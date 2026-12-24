"use server";
import { criarClienteServidor } from "@/lib/supabase/servidor";
import { obterSQL } from "@/lib/neon";
import { PRODUTOS_DEMO } from "@/lib/catalogo-demo";
import { revalidatePath } from "next/cache";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function obterUtilizador() {
  try {
    const supabase = await criarClienteServidor();
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  } catch {
    return null;
  }
}
export async function consultarFavorito(produtoId: string) {
  if (!UUID_RE.test(produtoId)) return { logado: false, favoritado: false };
  const user = await obterUtilizador(); if (!user) return { logado: false, favoritado: false };
  const sql = obterSQL();
  await sql`insert into perfis(id,nome,telefone) values(${user.id},${user.user_metadata?.nome ?? ""},${user.user_metadata?.telefone ?? ""}) on conflict(id) do nothing`;
  const rows = await sql`select 1 from favoritos where cliente_id=${user.id} and produto_id=${produtoId} limit 1`;
  return { logado: true, favoritado: rows.length > 0 };
}
export async function alternarFavorito(produtoId: string) {
  if (!UUID_RE.test(produtoId)) return { ok: false, precisaEntrar: false };
  const user = await obterUtilizador(); if (!user) return { ok: false, precisaEntrar: true };
  const sql = obterSQL();
  await sql`insert into perfis(id,nome,telefone) values(${user.id},${user.user_metadata?.nome ?? ""},${user.user_metadata?.telefone ?? ""}) on conflict(id) do nothing`;
  const rows = await sql`select 1 from favoritos where cliente_id=${user.id} and produto_id=${produtoId} limit 1`;
  if (rows.length) await sql`delete from favoritos where cliente_id=${user.id} and produto_id=${produtoId}`;
  else await sql`insert into favoritos(cliente_id,produto_id) values(${user.id},${produtoId}) on conflict do nothing`;
  revalidatePath("/conta/favoritos"); return { ok: true, favoritado: rows.length === 0 };
}
export async function obterPerfilPedido() {
  const user = await obterUtilizador(); if (!user) return null;
  try {
    const sql = obterSQL();
    await sql`insert into perfis(id,nome,telefone) values(${user.id},${user.user_metadata?.nome ?? ""},${user.user_metadata?.telefone ?? ""}) on conflict(id) do nothing`;
    const rows = await sql`select nome,telefone from perfis where id=${user.id} limit 1`;
    return rows[0] ?? null;
  } catch {
    return null;
  }
}
export async function validarCupomAction(codigo: string, subtotal: number) {
  try {
    const sql = obterSQL(); const code = codigo.trim().toUpperCase();
    const rows = await sql`select * from cupons where codigo=${code} and ativo=true limit 1`;
    const cupom = rows[0];
    if (!cupom) return { ok: false, mensagem: "Cupom inválido ou inativo.", desconto: 0 };
    if (cupom.validade && new Date(cupom.validade) < new Date()) return { ok: false, mensagem: "Cupom expirado.", desconto: 0 };
    if (cupom.usos_maximos && cupom.usos_atuais >= cupom.usos_maximos) return { ok: false, mensagem: "Cupom esgotado.", desconto: 0 };
    const desconto = Math.min(cupom.tipo === "percentual" ? subtotal * Number(cupom.valor) / 100 : Number(cupom.valor), subtotal);
    return { ok: true, mensagem: `Cupom aplicado: -${desconto.toLocaleString("pt-MZ")} MT`, desconto };
  } catch {
    return { ok: false, mensagem: "Não foi possível validar o cupom agora.", desconto: 0 };
  }
}
type ItemPedidoResolvido = { id: string; nome: string; preco: number; quantidade: number };
type RetornoRegistrarPedido =
  | { ok: true; pedidoId: string; subtotal: number; desconto: number; total: number; valorSinal: number; itens: ItemPedidoResolvido[] }
  | { ok: false; mensagem: string };

export async function registrarPedido(input: { nome: string; telefone: string; cupomCodigo?: string | null; itens: { id: string; quantidade: number }[] }): Promise<RetornoRegistrarPedido> {
  if (!input.nome.trim() || !input.telefone.trim() || !input.itens.length) return { ok: false, mensagem: "Preenche o nome, telefone e adiciona produtos ao pedido." };
  if (input.itens.some((i) => !Number.isInteger(i.quantidade) || i.quantidade < 1 || i.quantidade > 50)) return { ok: false, mensagem: "Quantidade inválida." };

  const ids = input.itens.map((i) => i.id);
  const todosDoBanco = ids.every((id) => UUID_RE.test(id));
  let sql: ReturnType<typeof obterSQL> | null = null;
  try { sql = obterSQL(); } catch { sql = null; }
  const user = await obterUtilizador();

  let itens: ItemPedidoResolvido[];
  if (todosDoBanco) {
    if (!sql) return { ok: false, mensagem: "Não foi possível ligar ao catálogo. Tenta novamente." };
    try {
      const produtos = await sql.query("select id,nome,preco,em_estoque from produtos where id = any($1::uuid[])", [ids]);
      if (produtos.length !== input.itens.length || produtos.some((p: any) => !p.em_estoque)) return { ok: false, mensagem: "Um ou mais produtos já não estão disponíveis. Atualiza o carrinho." };
      itens = input.itens.map((i) => { const p = produtos.find((x: any) => x.id === i.id)!; return { id: p.id, nome: p.nome, preco: Number(p.preco), quantidade: i.quantidade }; });
    } catch {
      return { ok: false, mensagem: "Não foi possível confirmar os produtos. Tenta novamente." };
    }
  } else {
    itens = [];
    for (const item of input.itens) {
      const demo = PRODUTOS_DEMO.find((p) => p.id === item.id);
      if (!demo || !demo.emEstoque) return { ok: false, mensagem: "Um ou mais produtos já não estão disponíveis. Atualiza o carrinho." };
      itens.push({ id: demo.id, nome: demo.nome, preco: demo.preco, quantidade: item.quantidade });
    }
  }

  const subtotal = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
  let desconto = 0; let cupomCodigo: string | null = null;
  if (input.cupomCodigo) {
    const validacao = await validarCupomAction(input.cupomCodigo, subtotal);
    if (validacao.ok) { desconto = validacao.desconto; cupomCodigo = input.cupomCodigo.trim().toUpperCase(); }
  }
  let percentualSinal = 0.5;
  if (sql) {
    try {
      const configs = await sql`select percentual_sinal from configuracoes where id=1 limit 1`;
      percentualSinal = Number(configs[0]?.percentual_sinal ?? 0.5);
    } catch {
      percentualSinal = 0.5;
    }
  }
  const valorSinal = (subtotal - desconto) * percentualSinal;

  if (!todosDoBanco || !sql) {
    return { ok: true, pedidoId: `ENC-${Date.now().toString().slice(-6)}`, subtotal, desconto, total: subtotal - desconto, valorSinal, itens };
  }

  try {
    if (user) await sql`insert into perfis(id,nome,telefone) values(${user.id},${input.nome.trim()},${input.telefone.trim()}) on conflict(id) do update set nome=excluded.nome,telefone=excluded.telefone`;
    const pedidos = await sql`insert into pedidos(cliente_id,nome_contato,telefone_contato,subtotal,desconto,valor_sinal,cupom_codigo) values(${user?.id ?? null},${input.nome.trim()},${input.telefone.trim()},${subtotal},${desconto},${valorSinal},${cupomCodigo}) returning id`;
    const pedidoId = pedidos[0].id;
    for (const item of itens) await sql`insert into itens_pedido(pedido_id,produto_id,nome,preco,quantidade) values(${pedidoId},${item.id},${item.nome},${item.preco},${item.quantidade})`;
    if (cupomCodigo) await sql`update cupons set usos_atuais=usos_atuais+1 where codigo=${cupomCodigo}`;
    revalidatePath("/conta/pedidos"); revalidatePath("/admin/pedidos");
    return { ok: true, pedidoId, subtotal, desconto, total: subtotal - desconto, valorSinal, itens };
  } catch {
    return { ok: false, mensagem: "Não foi possível registar o pedido. Tenta novamente." };
  }
}

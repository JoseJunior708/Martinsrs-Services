import { obterSQL } from "@/lib/neon";
import { Categoria, Produto, FiltrosProduto, Cupom, Pedido, ResultadoPaginado, Configuracoes } from "@/tipos";
import { PRODUTOS_POR_PAGINA } from "@/lib/config";
import { exigirAdmin } from "@/lib/admin";
import {
  CATEGORIAS_DEMO,
  PRODUTOS_DEMO,
  listarDemoPorCategoria,
  paginarDemo,
  pesquisarDemo,
} from "@/lib/catalogo-demo";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const mapearProduto = (r: any): Produto => ({
  id: String(r.id), nome: r.nome, preco: Number(r.preco), categoriaId: r.categoria_id ?? "",
  imagemPrincipal: r.imagem_principal ?? "", imagemHover: r.imagem_hover ?? undefined,
  emEstoque: Boolean(r.em_estoque), descricao: r.descricao ?? undefined,
});
const mapearCategoria = (r: any): Categoria => ({ id: r.id, titulo: r.titulo, descricao: r.descricao ?? undefined, categoriaPaiId: r.categoria_pai_id ?? null });
const paginas = (total: number, pagina: number) => ({ pagina: Math.max(1, pagina), totalPaginas: Math.max(1, Math.ceil(total / PRODUTOS_POR_PAGINA)) });
const ordemSQL = (ordem?: string) => ordem === "menor-preco" ? "p.preco ASC" : ordem === "maior-preco" ? "p.preco DESC" : "p.criado_em DESC";

const ALIASES: Record<string, string> = {
  carro: "automoveis", carros: "automoveis", automovel: "automoveis", automoveis: "automoveis", viatura: "automoveis", viaturas: "automoveis", carrinha: "automoveis", carrinhas: "automoveis",
  celular: "telemoveis", celulares: "telemoveis", telefone: "telemoveis", telefones: "telemoveis", telemovel: "telemoveis", telemoveis: "telemoveis", smartphone: "telemoveis", smartphones: "telemoveis", iphone: "telemoveis", samsung: "telemoveis",
  sapatilha: "calcado", sapatilhas: "calcado", tenis: "calcado", sapato: "calcado", sapatos: "calcado", calcado: "calcado",
  tinta: "construcao", tintas: "construcao", construcao: "construcao", ferramentas: "construcao", cimento: "construcao",
  computador: "eletronica", computadores: "eletronica", portatil: "eletronica", portateis: "eletronica", eletronica: "eletronica",
  coluna: "audio-video", colunas: "audio-video", televisao: "audio-video", tv: "audio-video", consola: "audio-video", consolas: "audio-video", som: "audio-video",
  frigorifico: "casa", geleira: "casa", eletrodomestico: "casa", eletrodomesticos: "casa",
};
function normalizar(texto: string) { return texto.toLocaleLowerCase("pt-MZ").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim(); }

async function categoriasDoBanco(): Promise<Categoria[]> {
  const sql = obterSQL();
  const rows = await sql`select id,titulo,descricao,categoria_pai_id from categorias order by titulo`;
  return rows.map(mapearCategoria);
}

export async function buscarCategorias(): Promise<Categoria[]> {
  try {
    const rows = await categoriasDoBanco();
    return rows.length ? rows : CATEGORIAS_DEMO;
  } catch {
    return CATEGORIAS_DEMO;
  }
}
export async function buscarCategoriasDoBanco(): Promise<Categoria[]> {
  try { return await categoriasDoBanco(); } catch { return []; }
}
export async function buscarCategoriasPrincipais() { return (await buscarCategorias()).filter((c) => !c.categoriaPaiId); }
export async function buscarSubcategorias(id: string) { return (await buscarCategorias()).filter((c) => c.categoriaPaiId === id); }

async function listarProdutos(where: string, params: any[], filtros?: FiltrosProduto): Promise<ResultadoPaginado<Produto>> {
  const sql = obterSQL();
  const pagina = Math.max(1, filtros?.pagina ?? 1);
  const condicoes = [where];
  const valores = [...params];
  if (filtros?.precoMin !== undefined) { valores.push(filtros.precoMin); condicoes.push(`p.preco >= $${valores.length}`); }
  if (filtros?.precoMax !== undefined) { valores.push(filtros.precoMax); condicoes.push(`p.preco <= $${valores.length}`); }
  const filtro = condicoes.filter(Boolean).join(" AND ");
  const countRows = await sql.query(`select count(*)::int as total from produtos p left join categorias c on c.id=p.categoria_id where ${filtro}`, valores);
  const total = Number(countRows[0]?.total ?? 0);
  const limite = PRODUTOS_POR_PAGINA; const offset = (pagina - 1) * limite;
  const rows = await sql.query(`select p.id,p.nome,p.preco,p.categoria_id,p.imagem_principal,p.imagem_hover,p.em_estoque,p.descricao from produtos p left join categorias c on c.id=p.categoria_id where ${filtro} order by ${ordemSQL(filtros?.ordenar)} limit ${limite} offset ${offset}`, valores);
  return { itens: rows.map(mapearProduto), total, ...paginas(total, pagina) };
}

export async function buscarProdutosParaSugestoes(): Promise<Produto[]> {
  try {
    const sql = obterSQL();
    const rows = await sql`select id,nome,preco,categoria_id,imagem_principal,imagem_hover,em_estoque,descricao from produtos order by criado_em desc limit 60`;
    if (rows.length) return rows.map(mapearProduto);
  } catch {
    // cai no catálogo de demonstração
  }
  return PRODUTOS_DEMO;
}

export async function buscarProdutos(filtros?: FiltrosProduto): Promise<ResultadoPaginado<Produto>> {
  try {
    const resultado = await listarProdutos("true", [], filtros);
    if (resultado.total > 0) return resultado;
  } catch {
    // cai no catálogo de demonstração
  }
  return paginarDemo(PRODUTOS_DEMO, filtros);
}

export async function buscarProdutosPorCategoria(categoriaId: string, filtros?: FiltrosProduto): Promise<ResultadoPaginado<Produto>> {
  try {
    const resultado = await listarProdutos("p.categoria_id in (with recursive arvore as (select id from categorias where id=$1 union all select c.id from categorias c join arvore a on c.categoria_pai_id=a.id) select id from arvore)", [categoriaId], filtros);
    if (resultado.total > 0) return resultado;
  } catch {
    // cai no catálogo de demonstração
  }
  return listarDemoPorCategoria(categoriaId, filtros);
}

export async function buscarProdutoPorId(id: string): Promise<Produto | null> {
  if (!UUID_RE.test(id)) return PRODUTOS_DEMO.find((p) => p.id === id) ?? null;
  try {
    const sql = obterSQL(); const rows = await sql`select id,nome,preco,categoria_id,imagem_principal,imagem_hover,em_estoque,descricao from produtos where id=${id} limit 1`;
    return rows[0] ? mapearProduto(rows[0]) : null;
  } catch {
    return null;
  }
}

export async function buscarProdutosPorNome(termo: string, filtros?: FiltrosProduto): Promise<ResultadoPaginado<Produto>> {
  try {
    const limpo = normalizar(termo); const categoria = ALIASES[limpo] ?? "";
    const resultado = await listarProdutos("(p.nome ilike $1 or coalesce(p.descricao,'') ilike $1 or c.titulo ilike $1 or p.categoria_id=$2)", [`%${termo}%`, categoria], filtros);
    if (resultado.total > 0) return resultado;
  } catch {
    // cai na pesquisa de demonstração
  }
  return pesquisarDemo(termo, filtros);
}

export async function buscarProdutosAdmin(termo: string | undefined, pagina: number) {
  await exigirAdmin();
  const sql = obterSQL(); const p = Math.max(1, pagina); const limite = PRODUTOS_POR_PAGINA; const offset = (p - 1) * limite;
  const q = (termo ?? "").trim();
  const countRows = q ? await sql`select count(*)::int as total from produtos where nome ilike ${`%${q}%`}` : await sql`select count(*)::int as total from produtos`;
  const total = Number(countRows[0]?.total ?? 0);
  const rows = q ? await sql`select id,nome,preco,categoria_id,imagem_principal,imagem_hover,em_estoque,descricao from produtos where nome ilike ${`%${q}%`} order by criado_em desc limit ${limite} offset ${offset}` : await sql`select id,nome,preco,categoria_id,imagem_principal,imagem_hover,em_estoque,descricao from produtos order by criado_em desc limit ${limite} offset ${offset}`;
  return { itens: rows.map(mapearProduto), total, ...paginas(total, p) };
}

function mapearCupom(r: any): Cupom { return { codigo: r.codigo, tipo: r.tipo, valor: Number(r.valor), ativo: r.ativo, validade: r.validade, usosMaximos: r.usos_maximos, usosAtuais: r.usos_atuais }; }
export async function buscarCupomPorCodigo(codigo: string): Promise<Cupom | null> {
  const sql = obterSQL(); const rows = await sql`select * from cupons where codigo=${codigo.trim().toUpperCase()} and ativo=true limit 1`;
  return rows[0] ? mapearCupom(rows[0]) : null;
}
export async function buscarTodosCupons(): Promise<Cupom[]> { await exigirAdmin(); const sql = obterSQL(); return (await sql`select * from cupons order by criado_em desc`).map(mapearCupom); }

export async function buscarFavoritosDoCliente(clienteId: string): Promise<Produto[]> {
  const sql = obterSQL(); const rows = await sql`select p.id,p.nome,p.preco,p.categoria_id,p.imagem_principal,p.imagem_hover,p.em_estoque,p.descricao from favoritos f join produtos p on p.id=f.produto_id where f.cliente_id=${clienteId} order by f.criado_em desc`;
  return rows.map(mapearProduto);
}
function mapearPedido(r: any, itens: any[]): Pedido {
  return { id: r.id, clienteId: r.cliente_id, nomeContato: r.nome_contato, telefoneContato: r.telefone_contato, subtotal: Number(r.subtotal), desconto: Number(r.desconto), valorSinal: Number(r.valor_sinal), cupomCodigo: r.cupom_codigo, status: r.status, criadoEm: r.criado_em, itens: itens.map((i) => ({ id: i.produto_id ?? String(i.id), nome: i.nome, preco: Number(i.preco), quantidade: i.quantidade })) };
}
async function carregarPedidos(where: "all" | "cliente", clienteId?: string): Promise<Pedido[]> {
  const sql = obterSQL();
  const rows = where === "cliente" ? await sql`select * from pedidos where cliente_id=${clienteId!} order by criado_em desc` : await sql`select * from pedidos order by criado_em desc`;
  if (!rows.length) return [];
  const ids = rows.map((r: any) => r.id);
  const itens = await sql.query("select * from itens_pedido where pedido_id = any($1::uuid[]) order by id", [ids]);
  return rows.map((r: any) => mapearPedido(r, itens.filter((i: any) => i.pedido_id === r.id)));
}
export async function buscarPedidosDoCliente(id: string) { return carregarPedidos("cliente", id); }
export async function buscarTodosPedidos() { await exigirAdmin(); return carregarPedidos("all"); }
export async function buscarConfiguracoes(): Promise<Configuracoes> {
  try {
    const sql = obterSQL(); const rows = await sql`select percentual_sinal,promocoes_ativas from configuracoes where id=1 limit 1`;
    return { percentualSinal: rows[0] ? Number(rows[0].percentual_sinal) : 0.5, promocoesAtivas: rows[0]?.promocoes_ativas ?? true };
  } catch {
    return { percentualSinal: 0.5, promocoesAtivas: true };
  }
}

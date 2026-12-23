// src/lib/dados.ts
import { criarClienteServidor } from "@/lib/supabase/servidor";
import { Categoria, Produto, FiltrosProduto, Cupom, Pedido, ResultadoPaginado, Configuracoes } from "@/tipos";
import { PRODUTOS_POR_PAGINA } from "@/lib/config";

type LinhaProduto = {
  id: string;
  nome: string;
  preco: number;
  categoria_id: string | null;
  imagem_principal: string | null;
  imagem_hover: string | null;
  em_estoque: boolean;
  descricao: string | null;
};

function mapearProduto(linha: LinhaProduto): Produto {
  return {
    id: linha.id,
    nome: linha.nome,
    preco: Number(linha.preco),
    categoriaId: linha.categoria_id ?? "",
    imagemPrincipal: linha.imagem_principal ?? "",
    imagemHover: linha.imagem_hover ?? undefined,
    emEstoque: linha.em_estoque,
    descricao: linha.descricao ?? undefined,
  };
}

const COLUNAS_PRODUTO =
  "id, nome, preco, categoria_id, imagem_principal, imagem_hover, em_estoque, descricao";

function aplicarFiltros(query: any, filtros?: FiltrosProduto) {
  if (filtros?.precoMin !== undefined) query = query.gte("preco", filtros.precoMin);
  if (filtros?.precoMax !== undefined) query = query.lte("preco", filtros.precoMax);

  switch (filtros?.ordenar) {
    case "menor-preco":
      query = query.order("preco", { ascending: true });
      break;
    case "maior-preco":
      query = query.order("preco", { ascending: false });
      break;
    default:
      query = query.order("criado_em", { ascending: false });
  }
  return query;
}

function montarResultadoPaginado(total: number, pagina: number): { de: number; ate: number; totalPaginas: number } {
  const paginaValida = Math.max(1, pagina);
  const de = (paginaValida - 1) * PRODUTOS_POR_PAGINA;
  const ate = de + PRODUTOS_POR_PAGINA - 1;
  const totalPaginas = Math.max(1, Math.ceil(total / PRODUTOS_POR_PAGINA));
  return { de, ate, totalPaginas };
}

// ---------- Categorias (com subcategoria) ----------
export async function buscarCategorias(): Promise<Categoria[]> {
  const supabase = await criarClienteServidor();
  const { data, error } = await supabase
    .from("categorias")
    .select("id, titulo, descricao, categoria_pai_id")
    .order("titulo");

  if (error) {
    console.error("Erro ao buscar categorias:", error.message);
    return [];
  }
  return (data ?? []).map((c: any) => ({
    id: c.id,
    titulo: c.titulo,
    descricao: c.descricao,
    categoriaPaiId: c.categoria_pai_id,
  }));
}

export async function buscarCategoriasPrincipais(): Promise<Categoria[]> {
  const todas = await buscarCategorias();
  return todas.filter((c) => !c.categoriaPaiId);
}

export async function buscarSubcategorias(categoriaPaiId: string): Promise<Categoria[]> {
  const todas = await buscarCategorias();
  return todas.filter((c) => c.categoriaPaiId === categoriaPaiId);
}

// ids da própria categoria + subcategorias dela (pra incluir produtos das filhas
// quando alguém navega numa categoria-mãe, tipo "Moda")
async function idsComSubcategorias(categoriaId: string): Promise<string[]> {
  const subcategorias = await buscarSubcategorias(categoriaId);
  return [categoriaId, ...subcategorias.map((s) => s.id)];
}

// ---------- Produtos ----------
export async function buscarProdutos(filtros?: FiltrosProduto): Promise<ResultadoPaginado<Produto>> {
  const supabase = await criarClienteServidor();
  const pagina = filtros?.pagina ?? 1;
  const { de, ate, totalPaginas } = montarResultadoPaginado(0, pagina);

  let query = supabase.from("produtos").select(COLUNAS_PRODUTO, { count: "exact" });
  query = aplicarFiltros(query, filtros);
  const { data, error, count } = await query.range(de, ate);

  if (error) {
    console.error("Erro ao buscar produtos:", error.message);
    return { itens: [], total: 0, pagina, totalPaginas: 1 };
  }
  const total = count ?? 0;
  return {
    itens: (data ?? []).map(mapearProduto),
    total,
    pagina,
    totalPaginas: Math.max(1, Math.ceil(total / PRODUTOS_POR_PAGINA)),
  };
}

export async function buscarProdutosPorCategoria(
  categoriaId: string,
  filtros?: FiltrosProduto
): Promise<ResultadoPaginado<Produto>> {
  const supabase = await criarClienteServidor();
  const pagina = filtros?.pagina ?? 1;
  const { de, ate } = montarResultadoPaginado(0, pagina);
  const ids = await idsComSubcategorias(categoriaId);

  let query = supabase.from("produtos").select(COLUNAS_PRODUTO, { count: "exact" }).in("categoria_id", ids);
  query = aplicarFiltros(query, filtros);
  const { data, error, count } = await query.range(de, ate);

  if (error) {
    console.error("Erro ao buscar produtos da categoria:", error.message);
    return { itens: [], total: 0, pagina, totalPaginas: 1 };
  }
  const total = count ?? 0;
  return {
    itens: (data ?? []).map(mapearProduto),
    total,
    pagina,
    totalPaginas: Math.max(1, Math.ceil(total / PRODUTOS_POR_PAGINA)),
  };
}

export async function buscarProdutoPorId(id: string): Promise<Produto | null> {
  const supabase = await criarClienteServidor();
  const { data, error } = await supabase.from("produtos").select(COLUNAS_PRODUTO).eq("id", id).single();
  if (error || !data) return null;
  return mapearProduto(data);
}

export async function buscarProdutosPorNome(
  termo: string,
  filtros?: FiltrosProduto
): Promise<ResultadoPaginado<Produto>> {
  const supabase = await criarClienteServidor();
  const pagina = filtros?.pagina ?? 1;
  const { de, ate } = montarResultadoPaginado(0, pagina);

  let query = supabase.from("produtos").select(COLUNAS_PRODUTO, { count: "exact" }).ilike("nome", `%${termo}%`);
  query = aplicarFiltros(query, filtros);
  const { data, error, count } = await query.range(de, ate);

  if (error) {
    console.error("Erro ao buscar produtos por nome:", error.message);
    return { itens: [], total: 0, pagina, totalPaginas: 1 };
  }
  const total = count ?? 0;
  return {
    itens: (data ?? []).map(mapearProduto),
    total,
    pagina,
    totalPaginas: Math.max(1, Math.ceil(total / PRODUTOS_POR_PAGINA)),
  };
}

// Pra listagem do admin: busca por nome (opcional) + paginação, sem RLS pública
export async function buscarProdutosAdmin(termo: string | undefined, pagina: number): Promise<ResultadoPaginado<Produto>> {
  const supabase = await criarClienteServidor();
  const { de, ate } = montarResultadoPaginado(0, pagina);

  let query = supabase.from("produtos").select(COLUNAS_PRODUTO, { count: "exact" }).order("criado_em", { ascending: false });
  if (termo) query = query.ilike("nome", `%${termo}%`);
  const { data, error, count } = await query.range(de, ate);

  if (error) return { itens: [], total: 0, pagina, totalPaginas: 1 };
  const total = count ?? 0;
  return {
    itens: (data ?? []).map(mapearProduto),
    total,
    pagina,
    totalPaginas: Math.max(1, Math.ceil(total / PRODUTOS_POR_PAGINA)),
  };
}

// ---------- Cupons ----------
export async function buscarCupomPorCodigo(codigo: string): Promise<Cupom | null> {
  const supabase = await criarClienteServidor();
  const { data, error } = await supabase
    .from("cupons")
    .select("*")
    .eq("codigo", codigo.trim().toUpperCase())
    .eq("ativo", true)
    .single();

  if (error || !data) return null;
  return {
    codigo: data.codigo,
    tipo: data.tipo,
    valor: Number(data.valor),
    ativo: data.ativo,
    validade: data.validade,
    usosMaximos: data.usos_maximos,
    usosAtuais: data.usos_atuais,
  };
}

export async function buscarTodosCupons(): Promise<Cupom[]> {
  const supabase = await criarClienteServidor();
  const { data, error } = await supabase.from("cupons").select("*").order("criado_em", { ascending: false });
  if (error) return [];
  return (data ?? []).map((c: any) => ({
    codigo: c.codigo,
    tipo: c.tipo,
    valor: Number(c.valor),
    ativo: c.ativo,
    validade: c.validade,
    usosMaximos: c.usos_maximos,
    usosAtuais: c.usos_atuais,
  }));
}

// ---------- Favoritos ----------
export async function buscarFavoritosDoCliente(clienteId: string): Promise<Produto[]> {
  const supabase = await criarClienteServidor();
  const { data, error } = await supabase
    .from("favoritos")
    .select(`produtos (${COLUNAS_PRODUTO})`)
    .eq("cliente_id", clienteId);

  if (error || !data) return [];
  return data.map((linha: any) => linha.produtos).filter(Boolean).map(mapearProduto);
}

// ---------- Pedidos ----------
function mapearPedido(linha: any): Pedido {
  return {
    id: linha.id,
    clienteId: linha.cliente_id,
    nomeContato: linha.nome_contato,
    telefoneContato: linha.telefone_contato,
    subtotal: Number(linha.subtotal),
    desconto: Number(linha.desconto),
    valorSinal: Number(linha.valor_sinal),
    cupomCodigo: linha.cupom_codigo,
    status: linha.status,
    criadoEm: linha.criado_em,
    itens: (linha.itens_pedido ?? []).map((i: any) => ({
      id: i.produto_id ?? String(i.id),
      nome: i.nome,
      preco: Number(i.preco),
      quantidade: i.quantidade,
    })),
  };
}

export async function buscarPedidosDoCliente(clienteId: string): Promise<Pedido[]> {
  const supabase = await criarClienteServidor();
  const { data, error } = await supabase
    .from("pedidos")
    .select("*, itens_pedido(*)")
    .eq("cliente_id", clienteId)
    .order("criado_em", { ascending: false });
  if (error || !data) return [];
  return data.map(mapearPedido);
}

export async function buscarTodosPedidos(): Promise<Pedido[]> {
  const supabase = await criarClienteServidor();
  const { data, error } = await supabase
    .from("pedidos")
    .select("*, itens_pedido(*)")
    .order("criado_em", { ascending: false });
  if (error || !data) return [];
  return data.map(mapearPedido);
}

// ---------- Configurações (sinal e promoções, editáveis pelo admin) ----------
export async function buscarConfiguracoes(): Promise<Configuracoes> {
  const supabase = await criarClienteServidor();
  const { data } = await supabase.from("configuracoes").select("*").eq("id", 1).maybeSingle();
  return {
    percentualSinal: data ? Number(data.percentual_sinal) : 0.5,
    promocoesAtivas: data ? data.promocoes_ativas : true,
  };
}

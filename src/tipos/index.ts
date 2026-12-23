// src/tipos/index.ts
export type Categoria = {
  id: string;
  titulo: string;
  descricao?: string;
  categoriaPaiId?: string | null;
};

export type Produto = {
  id: string;
  nome: string;
  preco: number;
  categoriaId: string;
  imagemPrincipal: string;
  imagemHover?: string;
  videoUrl?: string;
  emEstoque: boolean;
  descricao?: string;
};

export type ItemCarrinho = {
  id: string;
  nome: string;
  preco: number;
  quantidade: number;
};

export type Cupom = {
  codigo: string;
  tipo: "percentual" | "fixo";
  valor: number;
  ativo: boolean;
  validade: string | null;
  usosMaximos: number | null;
  usosAtuais: number;
};

export type Pedido = {
  id: string;
  clienteId: string | null;
  nomeContato: string;
  telefoneContato: string;
  subtotal: number;
  desconto: number;
  valorSinal: number;
  cupomCodigo: string | null;
  status: "pendente" | "confirmado" | "entregue" | "cancelado";
  criadoEm: string;
  itens?: ItemCarrinho[];
};

export type FiltrosProduto = {
  precoMin?: number;
  precoMax?: number;
  ordenar?: "menor-preco" | "maior-preco" | "mais-recente";
  pagina?: number;
};

export type ResultadoPaginado<T> = {
  itens: T[];
  total: number;
  pagina: number;
  totalPaginas: number;
};

export type Configuracoes = {
  percentualSinal: number;
  promocoesAtivas: boolean;
};

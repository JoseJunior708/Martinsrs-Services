import { Categoria, Produto } from "@/tipos";

export const CATEGORIAS_DEMO: Categoria[] = [
  { id: "telemoveis", titulo: "Telemóveis", descricao: "Smartphones e acessórios" },
  { id: "audio", titulo: "Áudio", descricao: "Colunas e acessórios de som" },
  { id: "informatica", titulo: "Informática", descricao: "Portáteis e computadores" },
  { id: "casa", titulo: "Casa e cozinha", descricao: "Equipamentos para o dia a dia" },
  { id: "moda-sapatilhas", titulo: "Calçado", descricao: "Sapatilhas e calçado casual" },
  { id: "automoveis", titulo: "Viaturas", descricao: "Carros e automóveis" },
];

export const PRODUTOS_DEMO: Produto[] = [
  { id: "demo-galaxy-a07", nome: "Samsung Galaxy A07", preco: 8500, categoriaId: "telemoveis", imagemPrincipal: "/img/IMG-20260331-WA0029.jpg", emEstoque: true, descricao: "Smartphone Samsung Galaxy A07. Preço e disponibilidade de demonstração." },
  { id: "demo-smartphone", nome: "Smartphone Android", preco: 12500, categoriaId: "telemoveis", imagemPrincipal: "/img/IMG-20260403-WA0002.jpg", emEstoque: true, descricao: "Smartphone Android. Preço e disponibilidade de demonstração." },
  { id: "demo-fones", nome: "Acessórios de áudio", preco: 1800, categoriaId: "audio", imagemPrincipal: "/img/IMG-20260530-WA0001.jpg", emEstoque: true, descricao: "Acessórios de áudio. Preço e disponibilidade de demonstração." },
  { id: "demo-coluna", nome: "Coluna Bluetooth", preco: 3200, categoriaId: "audio", imagemPrincipal: "/img/IMG-20260702-WA0028.jpg", emEstoque: true, descricao: "Coluna Bluetooth. Preço e disponibilidade de demonstração." },
  { id: "demo-laptop", nome: "Computador portátil", preco: 28500, categoriaId: "informatica", imagemPrincipal: "/img/IMG-20260702-WA0027.jpg", emEstoque: true, descricao: "Computador portátil. Preço e disponibilidade de demonstração." },
  { id: "demo-laptop-pro", nome: "Computador portátil premium", preco: 35000, categoriaId: "informatica", imagemPrincipal: "/img/IMG-20260803-WA0002.jpg", emEstoque: true, descricao: "Computador portátil. Preço e disponibilidade de demonstração." },
  { id: "demo-eletrodomestico", nome: "Equipamento de cozinha", preco: 4500, categoriaId: "casa", imagemPrincipal: "/img/IMG-20261022-WA0015.jpg", emEstoque: true, descricao: "Equipamento para casa e cozinha. Preço e disponibilidade de demonstração." },
  { id: "demo-sapatilhas", nome: "Sapatilhas desportivas", preco: 2200, categoriaId: "moda-sapatilhas", imagemPrincipal: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85", emEstoque: true, descricao: "Sapatilhas desportivas. Imagem, preço e disponibilidade ilustrativos para a demonstração." },
  { id: "demo-viatura", nome: "Viatura compacta", preco: 650000, categoriaId: "automoveis", imagemPrincipal: "/img/Picture3.jpg", emEstoque: true, descricao: "Viatura compacta. Preço e disponibilidade de demonstração." },
  { id: "demo-carro", nome: "Automóvel usado", preco: 720000, categoriaId: "automoveis", imagemPrincipal: "/img/Picture8.jpg", emEstoque: true, descricao: "Automóvel. Preço e disponibilidade de demonstração." },
];

const gruposSinonimos = [
  ["sapatilha", "sapatilhas", "tenis", "tênis", "sapato", "sapatos", "calcado", "calçado", "sneaker", "sneakers"],
  ["carro", "carros", "automovel", "automóveis", "automoveis", "viatura", "viaturas", "veiculo", "veículos", "veiculos"],
  ["celular", "telemovel", "telemóveis", "smartphone", "smartphones", "telefone", "telefones"],
  ["portatil", "portátil", "portateis", "portáteis", "laptop", "laptops", "computador", "computadores"],
];
const sinonimos = new Map<string, string[]>();
for (const grupo of gruposSinonimos) {
  for (const palavra of grupo) {
    sinonimos.set(palavra.normalize("NFD").replace(/[\u0300-\u036f]/g, ""), grupo);
  }
}

export function termosDePesquisa(termo: string): string[] {
  const limpo = termo.trim().toLocaleLowerCase("pt").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
  const expansoes = limpo.split(/\s+/).flatMap((palavra) => sinonimos.get(palavra) ?? [palavra]);
  return [...new Set([limpo, ...expansoes])];
}

export function correspondePesquisa(produto: Produto, termo: string): boolean {
  const palavras = termosDePesquisa(termo);
  const categoria = CATEGORIAS_DEMO.find((c) => c.id === produto.categoriaId);
  const conteudo = `${produto.nome} ${produto.descricao ?? ""} ${categoria?.titulo ?? ""} ${categoria?.descricao ?? ""}`.toLocaleLowerCase("pt").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return palavras.some((palavra) => {
    const normalizada = palavra.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return normalizada.length > 1 && conteudo.includes(normalizada);
  });
}

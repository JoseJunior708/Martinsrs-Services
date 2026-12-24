import { Car, Cpu, Footprints, Hammer, Home, Laptop, Shirt, Smartphone, Speaker, Store, Watch } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const CAPAS_CATEGORIAS: Record<string, string> = {
  casa: "/imagens/demo/casa-sofa.jpg",
  moda: "/imagens/demo/moda-hoodie.jpg",
  calcado: "/imagens/fundo-login-sapatilha.png",
  telemoveis: "/imagens/catalogo/produto-005.jpg",
  informatica: "/imagens/catalogo/produto-028.jpg",
  "audio-video": "/imagens/catalogo/produto-016.jpg",
  construcao: "/imagens/demo/construcao-tintas.jpg",
  automoveis: "/imagens/catalogo/produto-038.jpg",
  acessorios: "/imagens/catalogo/produto-048.jpg",
  eletronica: "/imagens/catalogo/produto-028.jpg",
};

export const NOME_CATEGORIAS: Record<string, string> = {
  casa: "Casa & Cozinha",
  moda: "Moda & Roupas",
  calcado: "Sapatilhas & Calçado",
  telemoveis: "Telemóveis",
  informatica: "Laptops & Informática",
  "audio-video": "Áudio, TV & Gaming",
  construcao: "Construção & Tintas",
  automoveis: "Viaturas",
  acessorios: "Acessórios",
  eletronica: "Eletrónica",
};

export const ICONES_CATEGORIA: Record<string, LucideIcon> = {
  casa: Home,
  moda: Shirt,
  calcado: Footprints,
  telemoveis: Smartphone,
  informatica: Laptop,
  "audio-video": Speaker,
  construcao: Hammer,
  automoveis: Car,
  acessorios: Watch,
  eletronica: Cpu,
};

export function iconeParaCategoria(id: string): LucideIcon {
  return ICONES_CATEGORIA[id] ?? Store;
}

export function capaParaCategoria(id: string): string {
  return CAPAS_CATEGORIAS[id] ?? "/imagens/fundo-login-sapatilha.png";
}

export function nomeParaCategoria(id: string): string {
  return NOME_CATEGORIAS[id] ?? id;
}

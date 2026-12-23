// src/lib/validacao.ts
import { z } from "zod";

export const esquemaProduto = z.object({
  nome: z.string().trim().min(2, "Nome muito curto").max(120, "Nome muito longo"),
  preco: z.coerce.number().positive("Preço deve ser maior que zero").max(10_000_000),
  categoriaId: z.string().max(64).optional().nullable(),
  descricao: z.string().max(2000).optional().nullable(),
  emEstoque: z.boolean(),
});

export const esquemaCategoria = z.object({
  id: z.string().trim().toLowerCase().min(2).max(64).regex(/^[a-z0-9-]+$/, "Use só letras minúsculas, números e hífen"),
  titulo: z.string().trim().min(2).max(80),
  descricao: z.string().max(200).optional().nullable(),
  categoriaPaiId: z.string().max(64).optional().nullable(),
});

export const esquemaCupom = z.object({
  codigo: z.string().trim().toUpperCase().min(3).max(30),
  tipo: z.enum(["percentual", "fixo"]),
  valor: z.coerce.number().positive(),
  validade: z.string().optional().nullable(),
  usosMaximos: z.coerce.number().int().positive().optional().nullable(),
});

export const esquemaContato = z.object({
  nome: z.string().trim().min(2, "Nome muito curto").max(120),
  telefone: z.string().trim().min(9, "Telefone inválido").max(20),
});

export const esquemaConfiguracoes = z.object({
  percentualSinal: z.coerce.number().min(0.01).max(1),
  promocoesAtivas: z.boolean(),
});

export const TIPOS_IMAGEM_PERMITIDOS = ["image/jpeg", "image/png", "image/webp", "image/gif"];
export const TAMANHO_MAXIMO_IMAGEM_BYTES = 5 * 1024 * 1024;

export function validarArquivoImagem(arquivo: File): string | null {
  if (!TIPOS_IMAGEM_PERMITIDOS.includes(arquivo.type)) {
    return "Formato de imagem não permitido. Use JPEG, PNG, WEBP ou GIF.";
  }
  if (arquivo.size > TAMANHO_MAXIMO_IMAGEM_BYTES) {
    return "Imagem maior que 5MB.";
  }
  return null;
}

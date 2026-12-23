// src/lib/config.ts
export const NUMERO_WHATSAPP = "258000000000"; // TODO: substituir pelo número real
export const MOEDA = "MT";
export const PRODUTOS_POR_PAGINA = 24;

export function formatarMoeda(valor: number): string {
  return `${valor.toLocaleString("pt-MZ")} ${MOEDA}`;
}

// Limpa o telefone digitado pelo cliente e garante o código do país (258),
// pra o link do WhatsApp funcionar mesmo se a pessoa digitar só os 9 dígitos.
export function formatarTelefoneWhatsApp(telefone: string): string {
  const limpo = telefone.replace(/\D/g, "");
  if (limpo.startsWith("258")) return limpo;
  if (limpo.length === 9) return `258${limpo}`;
  return limpo;
}

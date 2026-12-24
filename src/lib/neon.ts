import "server-only";
import { neon } from "@neondatabase/serverless";

/** Ligação server-side à base de dados Neon. Nunca importar em componentes cliente. */
export function obterSQL() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL não está configurada. Adiciona a ligação da Neon ao .env.local.");
  return neon(url);
}

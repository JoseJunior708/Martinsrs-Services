"use server";
import { obterSQL } from "@/lib/neon";
import { exigirAdmin } from "@/lib/admin";
import { esquemaConfiguracoes } from "@/lib/validacao";
import { revalidatePath } from "next/cache";
export async function atualizarConfiguracoes(formData: FormData) {
  await exigirAdmin();
  const percentual = Number(formData.get("percentualSinal")) / 100;
  const resultado = esquemaConfiguracoes.safeParse({ percentualSinal: percentual, promocoesAtivas: formData.get("promocoesAtivas") === "on" });
  if (!resultado.success) throw new Error("Valores inválidos. O sinal deve estar entre 1% e 100%.");
  const sql = obterSQL();
  await sql`insert into configuracoes(id,percentual_sinal,promocoes_ativas,atualizado_em) values(1,${resultado.data.percentualSinal},${resultado.data.promocoesAtivas},now()) on conflict(id) do update set percentual_sinal=excluded.percentual_sinal,promocoes_ativas=excluded.promocoes_ativas,atualizado_em=now()`;
  revalidatePath("/", "layout");
}

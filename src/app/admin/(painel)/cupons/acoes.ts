"use server";
import { obterSQL } from "@/lib/neon";
import { exigirAdmin } from "@/lib/admin";
import { esquemaCupom } from "@/lib/validacao";
import { revalidatePath } from "next/cache";
export async function criarCupom(formData: FormData) {
  await exigirAdmin();
  const resultado = esquemaCupom.safeParse({ codigo: formData.get("codigo"), tipo: formData.get("tipo"), valor: formData.get("valor"), validade: formData.get("validade") || null, usosMaximos: formData.get("usosMaximos") || null });
  if (!resultado.success) throw new Error(resultado.error.issues[0]?.message ?? "Dados inválidos");
  const sql = obterSQL();
  await sql`insert into cupons(codigo,tipo,valor,validade,usos_maximos) values(${resultado.data.codigo},${resultado.data.tipo},${resultado.data.valor},${resultado.data.validade},${resultado.data.usosMaximos})`;
  revalidatePath("/admin/cupons");
}
export async function alternarCupom(codigo: string, ativo: boolean) { await exigirAdmin(); const sql = obterSQL(); await sql`update cupons set ativo=${ativo} where codigo=${codigo}`; revalidatePath("/admin/cupons"); }

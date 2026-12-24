"use server";
import { obterSQL } from "@/lib/neon";
import { exigirAdmin } from "@/lib/admin";
import { esquemaCategoria } from "@/lib/validacao";
import { revalidatePath } from "next/cache";
export async function criarCategoria(formData: FormData) {
  await exigirAdmin();
  const resultado = esquemaCategoria.safeParse({ id: formData.get("id"), titulo: formData.get("titulo"), descricao: formData.get("descricao") || null, categoriaPaiId: formData.get("categoriaPaiId") || null });
  if (!resultado.success) throw new Error(resultado.error.issues[0]?.message ?? "Dados inválidos");
  const sql = obterSQL();
  await sql`insert into categorias(id,titulo,descricao,categoria_pai_id) values(${resultado.data.id},${resultado.data.titulo},${resultado.data.descricao},${resultado.data.categoriaPaiId})`;
  revalidatePath("/admin/categorias"); revalidatePath("/");
}
export async function apagarCategoria(id: string) {
  await exigirAdmin(); const sql = obterSQL(); await sql`delete from categorias where id=${id}`;
  revalidatePath("/admin/categorias"); revalidatePath("/");
}

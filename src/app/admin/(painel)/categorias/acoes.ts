"use server";
import { criarClienteServidor } from "@/lib/supabase/servidor";
import { esquemaCategoria } from "@/lib/validacao";
import { revalidatePath } from "next/cache";

export async function criarCategoria(formData: FormData) {
  const resultado = esquemaCategoria.safeParse({
    id: formData.get("id"),
    titulo: formData.get("titulo"),
    descricao: formData.get("descricao") || null,
    categoriaPaiId: formData.get("categoriaPaiId") || null,
  });
  if (!resultado.success) throw new Error(resultado.error.issues[0]?.message ?? "Dados inválidos");

  const supabase = await criarClienteServidor();
  const { error } = await supabase.from("categorias").insert({
    id: resultado.data.id,
    titulo: resultado.data.titulo,
    descricao: resultado.data.descricao,
    categoria_pai_id: resultado.data.categoriaPaiId,
  });
  if (error) throw new Error(error.message);

  revalidatePath("/admin/categorias");
  revalidatePath("/");
}

export async function apagarCategoria(id: string) {
  const supabase = await criarClienteServidor();
  const { error } = await supabase.from("categorias").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/categorias");
  revalidatePath("/");
}

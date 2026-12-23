"use server";
import { criarClienteServidor } from "@/lib/supabase/servidor";
import { esquemaCupom } from "@/lib/validacao";
import { revalidatePath } from "next/cache";

export async function criarCupom(formData: FormData) {
  const resultado = esquemaCupom.safeParse({
    codigo: formData.get("codigo"),
    tipo: formData.get("tipo"),
    valor: formData.get("valor"),
    validade: formData.get("validade") || null,
    usosMaximos: formData.get("usosMaximos") || null,
  });
  if (!resultado.success) throw new Error(resultado.error.issues[0]?.message ?? "Dados inválidos");

  const supabase = await criarClienteServidor();
  const { error } = await supabase.from("cupons").insert({
    codigo: resultado.data.codigo,
    tipo: resultado.data.tipo,
    valor: resultado.data.valor,
    validade: resultado.data.validade,
    usos_maximos: resultado.data.usosMaximos,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/admin/cupons");
}

export async function alternarCupom(codigo: string, ativo: boolean) {
  const supabase = await criarClienteServidor();
  await supabase.from("cupons").update({ ativo }).eq("codigo", codigo);
  revalidatePath("/admin/cupons");
}

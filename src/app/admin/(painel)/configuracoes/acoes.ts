"use server";
import { criarClienteServidor } from "@/lib/supabase/servidor";
import { esquemaConfiguracoes } from "@/lib/validacao";
import { revalidatePath } from "next/cache";

export async function atualizarConfiguracoes(formData: FormData) {
  const percentual = Number(formData.get("percentualSinal")) / 100;
  const resultado = esquemaConfiguracoes.safeParse({
    percentualSinal: percentual,
    promocoesAtivas: formData.get("promocoesAtivas") === "on",
  });
  if (!resultado.success) throw new Error("Valores inválidos. O sinal deve estar entre 1% e 100%.");

  const supabase = await criarClienteServidor();
  const { error } = await supabase
    .from("configuracoes")
    .update({
      percentual_sinal: resultado.data.percentualSinal,
      promocoes_ativas: resultado.data.promocoesAtivas,
      atualizado_em: new Date().toISOString(),
    })
    .eq("id", 1);
  if (error) throw new Error(error.message);

  revalidatePath("/", "layout");
}

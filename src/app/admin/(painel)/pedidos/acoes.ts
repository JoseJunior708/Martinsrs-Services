"use server";
import { criarClienteServidor } from "@/lib/supabase/servidor";
import { revalidatePath } from "next/cache";

const STATUS_VALIDOS = ["pendente", "confirmado", "entregue", "cancelado"];

export async function atualizarStatusPedido(id: string, status: string) {
  if (!STATUS_VALIDOS.includes(status)) throw new Error("Estado inválido");
  const supabase = await criarClienteServidor();
  const { error } = await supabase.from("pedidos").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/pedidos");
}

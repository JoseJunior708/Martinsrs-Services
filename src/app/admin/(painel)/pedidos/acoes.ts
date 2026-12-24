"use server";
import { obterSQL } from "@/lib/neon";
import { exigirAdmin } from "@/lib/admin";
import { revalidatePath } from "next/cache";
const STATUS_VALIDOS = ["pendente", "confirmado", "entregue", "cancelado"];
export async function atualizarStatusPedido(id: string, status: string) {
  await exigirAdmin(); if (!STATUS_VALIDOS.includes(status)) throw new Error("Estado inválido");
  const sql = obterSQL(); await sql`update pedidos set status=${status} where id=${id}`; revalidatePath("/admin/pedidos");
}

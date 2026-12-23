"use server";
import { criarClienteServidor } from "@/lib/supabase/servidor";
import { redirect } from "next/navigation";

const MAXIMO_TENTATIVAS = 5;
const JANELA_MINUTOS = 15;

export async function entrar(_estadoAnterior: string | null, formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const senha = formData.get("senha") as string;
  if (!email || !senha) return "Preenche email e senha.";

  const supabase = await criarClienteServidor();
  const desde = new Date(Date.now() - JANELA_MINUTOS * 60 * 1000).toISOString();
  const { count } = await supabase.from("tentativas_login").select("id", { count: "exact", head: true }).eq("email", email).gte("criado_em", desde);

  if ((count ?? 0) >= MAXIMO_TENTATIVAS) return `Muitas tentativas. Aguarda ${JANELA_MINUTOS} minutos antes de tentar de novo.`;

  const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
  if (error) {
    await supabase.from("tentativas_login").insert({ email });
    return "Email ou senha incorretos.";
  }
  redirect("/admin");
}

export async function sair() {
  const supabase = await criarClienteServidor();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

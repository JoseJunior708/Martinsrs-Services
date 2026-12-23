"use server";

import { criarClienteServidor } from "@/lib/supabase/servidor";
import { esquemaContato } from "@/lib/validacao";
import { redirect } from "next/navigation";

const MAXIMO_TENTATIVAS = 5;
const JANELA_MINUTOS = 15;

async function verificarBloqueio(supabase: Awaited<ReturnType<typeof criarClienteServidor>>, email: string) {
  const desde = new Date(Date.now() - JANELA_MINUTOS * 60 * 1000).toISOString();
  const { count } = await supabase
    .from("tentativas_login")
    .select("id", { count: "exact", head: true })
    .eq("email", email)
    .gte("criado_em", desde);
  return (count ?? 0) >= MAXIMO_TENTATIVAS;
}

export async function criarConta(_estadoAnterior: string | null, formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const senha = formData.get("senha") as string;
  const nome = formData.get("nome") as string;
  const telefone = formData.get("telefone") as string;

  const contato = esquemaContato.safeParse({ nome, telefone });
  if (!contato.success) return contato.error.issues[0]?.message ?? "Dados inválidos";
  if (!email || !senha || senha.length < 6) return "Email inválido ou senha com menos de 6 caracteres.";

  const supabase = await criarClienteServidor();

  if (await verificarBloqueio(supabase, email)) {
    return `Muitas tentativas com esse email. Aguarda ${JANELA_MINUTOS} minutos.`;
  }

  const { error } = await supabase.auth.signUp({ email, password: senha, options: { data: { nome, telefone } } });

  if (error) {
    await supabase.from("tentativas_login").insert({ email });
    return error.message.includes("already registered") ? "Esse email já tem conta." : "Não foi possível criar a conta.";
  }

  redirect("/conta");
}

export async function entrarCliente(_estadoAnterior: string | null, formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const senha = formData.get("senha") as string;

  const supabase = await criarClienteServidor();

  if (await verificarBloqueio(supabase, email)) {
    return `Muitas tentativas. Aguarda ${JANELA_MINUTOS} minutos antes de tentar de novo.`;
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password: senha });

  if (error) {
    await supabase.from("tentativas_login").insert({ email });
    return "Email ou senha incorretos.";
  }
  redirect("/conta");
}

export async function sairCliente() {
  const supabase = await criarClienteServidor();
  await supabase.auth.signOut();
  redirect("/");
}

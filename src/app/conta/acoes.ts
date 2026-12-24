"use server";
import { criarClienteServidor } from "@/lib/supabase/servidor";
import { esquemaContato } from "@/lib/validacao";
import { obterSQL } from "@/lib/neon";
import { redirect } from "next/navigation";

const MAXIMO_TENTATIVAS = 5;
const JANELA_MINUTOS = 15;
async function verificarBloqueio(email: string) {
  const sql = obterSQL();
  const rows = await sql`select count(*)::int as total from tentativas_login where email=${email} and criado_em > now() - make_interval(mins => ${JANELA_MINUTOS})`;
  return Number(rows[0]?.total ?? 0) >= MAXIMO_TENTATIVAS;
}
async function registarTentativa(email: string) { const sql = obterSQL(); await sql`insert into tentativas_login(email) values(${email})`; }

export async function criarConta(_estadoAnterior: string | null, formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const senha = formData.get("senha") as string;
  const nome = (formData.get("nome") as string)?.trim();
  const telefone = (formData.get("telefone") as string)?.trim();
  const contato = esquemaContato.safeParse({ nome, telefone });
  if (!contato.success) return contato.error.issues[0]?.message ?? "Dados inválidos";
  if (!email || !senha || senha.length < 6) return "Email inválido ou senha com menos de 6 caracteres.";
  if (await verificarBloqueio(email)) return `Muitas tentativas com esse email. Aguarda ${JANELA_MINUTOS} minutos.`;
  const supabase = await criarClienteServidor();
  const { data, error } = await supabase.auth.signUp({ email, password: senha, options: { data: { nome, telefone } } });
  if (error || !data.user) { await registarTentativa(email); return error?.message.includes("already registered") ? "Esse email já tem conta." : "Não foi possível criar a conta."; }
  const sql = obterSQL();
  await sql`insert into perfis(id,nome,telefone) values(${data.user.id},${nome},${telefone}) on conflict(id) do update set nome=excluded.nome, telefone=excluded.telefone`;
  redirect("/conta");
}
export async function entrarCliente(_estadoAnterior: string | null, formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase(); const senha = formData.get("senha") as string;
  if (!email || !senha) return "Preenche email e senha.";
  if (await verificarBloqueio(email)) return `Muitas tentativas. Aguarda ${JANELA_MINUTOS} minutos antes de tentar de novo.`;
  const supabase = await criarClienteServidor(); const { data, error } = await supabase.auth.signInWithPassword({ email, password: senha });
  if (error) { await registarTentativa(email); return "Email ou senha incorretos."; }
  if (data.user) {
    const sql = obterSQL();
    await sql`insert into perfis(id,nome,telefone) values(${data.user.id},${data.user.user_metadata?.nome ?? ""},${data.user.user_metadata?.telefone ?? ""}) on conflict(id) do nothing`;
  }
  redirect("/conta");
}
export async function sairCliente() { const supabase = await criarClienteServidor(); await supabase.auth.signOut(); redirect("/"); }

export async function solicitarRedefinicaoSenha(_estadoAnterior: string | null, formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  if (!email) return "Informe o teu email.";
  try {
    const supabase = await criarClienteServidor();
    const origem = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origem}/conta/redefinir-senha` });
    if (error) return "Não foi possível enviar o email. Tenta novamente.";
    return "success";
  } catch {
    return "Não foi possível enviar o email. Tenta novamente.";
  }
}

export async function redefinirSenha(_estadoAnterior: string | null, formData: FormData) {
  const senha = formData.get("senha") as string;
  const confirmarSenha = formData.get("confirmarSenha") as string;
  if (!senha || senha.length < 6) return "A senha deve ter pelo menos 6 caracteres.";
  if (senha !== confirmarSenha) return "As senhas não coincidem.";
  try {
    const supabase = await criarClienteServidor();
    const { error } = await supabase.auth.updateUser({ password: senha });
    if (error) return "Não foi possível redefinir a senha. O link pode ter expirado.";
    return "success";
  } catch {
    return "Não foi possível redefinir a senha. Tenta novamente.";
  }
}

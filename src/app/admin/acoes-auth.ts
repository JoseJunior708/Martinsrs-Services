"use server";
import { criarClienteServidor } from "@/lib/supabase/servidor";
import { obterSQL } from "@/lib/neon";
import { redirect } from "next/navigation";
const MAXIMO_TENTATIVAS = 5;
const JANELA_MINUTOS = 15;
export async function entrar(_estadoAnterior: string | null, formData: FormData) {
  const email = (formData.get("email") as string)?.trim().toLowerCase(); const senha = formData.get("senha") as string;
  if (!email || !senha) return "Preenche email e senha.";
  const sql = obterSQL();
  const rows = await sql`select count(*)::int as total from tentativas_login where email=${email} and criado_em > now() - make_interval(mins => ${JANELA_MINUTOS})`;
  if (Number(rows[0]?.total ?? 0) >= MAXIMO_TENTATIVAS) return `Muitas tentativas. Aguarda ${JANELA_MINUTOS} minutos antes de tentar de novo.`;
  const supabase = await criarClienteServidor(); const { data, error } = await supabase.auth.signInWithPassword({ email, password: senha });
  if (error || data.user?.app_metadata?.role !== "admin") { await sql`insert into tentativas_login(email) values(${email})`; if (!error) await supabase.auth.signOut(); return "Email ou senha incorretos, ou conta sem permissões de administração."; }
  redirect("/admin");
}
export async function sair() { const supabase = await criarClienteServidor(); await supabase.auth.signOut(); redirect("/admin/login"); }

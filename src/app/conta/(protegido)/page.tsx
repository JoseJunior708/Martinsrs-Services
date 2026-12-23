import { criarClienteServidor } from "@/lib/supabase/servidor";

export default async function PaginaConta() {
  const supabase = await criarClienteServidor();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: perfil } = await supabase.from("perfis").select("nome, telefone").eq("id", user?.id).maybeSingle();

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <h1 className="text-xl font-bold text-gray-900 mb-4">Olá, {perfil?.nome ?? "cliente"}</h1>
      <p className="text-gray-600 text-sm">Email: {user?.email}</p>
      <p className="text-gray-600 text-sm">Telefone: {perfil?.telefone ?? "—"}</p>
    </div>
  );
}

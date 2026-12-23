"use client";

import { useActionState, useEffect, useState } from "react";
import { redefinirSenha } from "../acoes";
import { criarClienteNavegador } from "@/lib/supabase/client";

export default function PaginaRedefinirSenha() {
  const [erro, aoEnviar, estaEnviando] = useActionState(redefinirSenha, null);
  const [tokensValidos, setTokensValidos] = useState(false);
  const [verificando, setVerificando] = useState(true);

  useEffect(() => {
    async function verificarSessaoDeRecuperacao() {
      const supabase = criarClienteNavegador();
      const { data } = await supabase.auth.getSession();
      setTokensValidos(data.session?.user !== undefined);
      setVerificando(false);
    }
    void verificarSessaoDeRecuperacao();
  }, []);

  if (erro === "success") {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-sm text-center">
          <h1 className="text-xl font-black text-gray-900 mb-2">Senha atualizada</h1>
          <p className="text-gray-500 mb-6">Já podes entrar na tua conta com a nova senha.</p>
          <a href="/conta/entrar" className="inline-flex rounded-lg bg-gray-900 px-5 py-3 font-bold text-white hover:bg-black">Voltar ao login</a>
        </div>
      </main>
    );
  }

  if (verificando) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-sm text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-500">Verificando link...</p>
        </div>
      </main>
    );
  }

  if (!tokensValidos) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-sm text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-gray-900 mb-2">Link inválido ou expirado</h2>
          <p className="text-gray-500 mb-6">
            Este link de redefinição não é mais válido. Solicite um novo.
          </p>
          <a href="/conta/esqueci-senha" className="text-blue-600 font-semibold hover:underline">
            Solicitar novo link
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-sm">
        <h1 className="text-xl font-black text-gray-900 mb-1">Nova senha</h1>
        <p className="text-sm text-gray-500 mb-6">Digite sua nova senha abaixo.</p>

        <form action={aoEnviar} className="space-y-4">
          <label className="block text-sm font-medium text-gray-700">Nova senha</label>
          <input
            name="senha"
            type="password"
            required
            minLength={6}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <label className="block text-sm font-medium text-gray-700">Confirmar nova senha</label>
          <input
            name="confirmarSenha"
            type="password"
            required
            minLength={6}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {erro && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {erro}
            </p>
          )}

          <button
            type="submit"
            disabled={estaEnviando}
            className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50"
          >
            {estaEnviando ? "Redefinindo..." : "Redefinir senha"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          <a href="/conta/entrar" className="text-blue-600 font-semibold hover:underline">
            Voltar para o login
          </a>
        </p>
      </div>
    </main>
  );
}

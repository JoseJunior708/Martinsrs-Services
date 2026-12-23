"use client";

import { useActionState } from "react";
import Link from "next/link";
import { solicitarRedefinicaoSenha } from "../acoes";

export default function PaginaEsqueciSenha() {
  const [estado, aoEnviar, estaEnviando] = useActionState(solicitarRedefinicaoSenha, null);
  const sucesso = estado === "success";

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-sm">
        <h1 className="text-xl font-black text-gray-900 mb-1">Esqueci a senha</h1>
        <p className="text-sm text-gray-500 mb-6">
          Informe seu email para receber instruções de redefinição.
        </p>

        {!sucesso && (
          <form action={aoEnviar} className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              name="email"
              type="email"
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {estado && !sucesso && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                {estado}
              </p>
            )}

            <button
              type="submit"
              disabled={estaEnviando}
              className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50"
            >
              {estaEnviando ? "Enviando..." : "Enviar link de redefinição"}
            </button>
          </form>
        )}

        {sucesso && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">Email enviado!</h2>
            <p className="text-gray-500 mb-6">
              Verifique sua caixa de entrada (e spam) para o link de redefinição de senha.
            </p>
            <Link href="/conta/entrar" className="text-blue-600 font-semibold hover:underline">
              Voltar para o login
            </Link>
          </div>
        )}

        <p className="mt-6 text-center text-sm text-gray-500">
          <Link href="/conta/entrar" className="text-blue-600 font-semibold hover:underline">
            Voltar para o login
          </Link>
        </p>
      </div>
    </main>
  );
}

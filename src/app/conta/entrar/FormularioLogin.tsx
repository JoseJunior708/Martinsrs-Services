"use client";

import { useActionState } from "react";
import Link from "next/link";
import { entrarCliente } from "../acoes";

interface FormularioLoginProps {
  redefinido?: boolean;
}

export default function FormularioLogin({ redefinido }: FormularioLoginProps) {
  const [erro, aoEnviar, estaEnviando] = useActionState(entrarCliente, null);

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <form action={aoEnviar} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-sm">
        <h1 className="text-xl font-black text-gray-900 mb-1">Entrar</h1>

        {redefinido && (
          <div className="mb-4 p-3 bg-green-50 border border-green-100 rounded-lg text-sm text-green-700">
            Senha redefinida com sucesso! Faça login com a nova senha.
          </div>
        )}

        <p className="text-sm text-gray-500 mb-6">
          Não tens conta?{" "}
          <Link href="/conta/criar" className="text-blue-600 font-semibold">Criar agora</Link>
        </p>

        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input name="email" type="email" required
          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

        <div className="flex justify-between mb-4">
          <label className="block text-sm font-medium text-gray-700">Senha</label>
          <Link href="/conta/esqueci-senha" className="text-sm text-blue-600 hover:underline">
            Esqueci a senha
          </Link>
        </div>
        <input name="senha" type="password" required
          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

        {erro && <p className="text-sm text-red-600 mb-4 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{erro}</p>}

        <button type="submit" disabled={estaEnviando}
          className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50">
          {estaEnviando ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </main>
  );
}
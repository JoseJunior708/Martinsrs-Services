"use client";
import { useActionState } from "react";
import Link from "next/link";
import { criarConta } from "../acoes";

export default function PaginaCriarConta() {
  const [erro, aoEnviar, estaEnviando] = useActionState(criarConta, null);
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <form action={aoEnviar} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-sm">
        <h1 className="text-xl font-black text-gray-900 mb-1">Criar conta</h1>
        <p className="text-sm text-gray-500 mb-6">Já tens conta? <Link href="/conta/entrar" className="text-blue-600 font-semibold">Entra</Link></p>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
        <input name="nome" required className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
        <input name="telefone" required placeholder="84xxxxxxx" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input name="email" type="email" required className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
        <input name="senha" type="password" required minLength={6} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        {erro && <p className="text-sm text-red-600 mb-4 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{erro}</p>}
        <button type="submit" disabled={estaEnviando} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50">
          {estaEnviando ? "A criar..." : "Criar conta"}
        </button>
      </form>
    </main>
  );
}

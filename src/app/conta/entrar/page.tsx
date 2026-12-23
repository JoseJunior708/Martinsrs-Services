"use client";
import { useActionState } from "react";
import Link from "next/link";
import { entrarCliente } from "../acoes";

export default function PaginaEntrarCliente() {
  const [erro, aoEnviar, estaEnviando] = useActionState(entrarCliente, null);
  return (
    <main className="relative flex min-h-screen items-center justify-start overflow-hidden bg-[#06130d] px-4 py-10 sm:px-8 lg:px-16"
      style={{ backgroundImage: "linear-gradient(90deg, rgba(3,12,8,.94) 0%, rgba(3,12,8,.78) 46%, rgba(3,12,8,.12) 100%), url('/imagens/fundo-login-sapatilha.png')", backgroundSize: "cover", backgroundPosition: "center" }}>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/5" />
      <div className="relative z-10 w-full max-w-md">
        <Link href="/" className="mb-8 inline-flex text-sm font-semibold tracking-wide text-white/75 transition hover:text-white">← Voltar ao website</Link>
        <form action={aoEnviar} className="rounded-[2rem] border border-white/15 bg-[#07140e]/85 p-7 text-white shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-9">
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[.28em] text-emerald-300">Bem-vindo de volta</p>
            <h1 className="mt-3 text-3xl font-black tracking-tight">A tua conta<span className="text-amber-300">.</span></h1>
            <p className="mt-2 text-sm text-white/60">Entra para acompanhar os teus pedidos e favoritos.</p>
          </div>
          <label className="mb-2 block text-sm font-semibold text-white/85">Email</label>
          <input name="email" type="email" required autoComplete="username" placeholder="teu@email.com" className="mb-5 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-emerald-300 focus:ring-2 focus:ring-emerald-300/20" />
          <label className="mb-2 block text-sm font-semibold text-white/85">Senha</label>
          <input name="senha" type="password" required autoComplete="current-password" placeholder="A tua senha" className="mb-4 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-emerald-300 focus:ring-2 focus:ring-emerald-300/20" />
          {erro && <p className="mb-4 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">{erro}</p>}
          <button type="submit" disabled={estaEnviando} className="w-full rounded-xl bg-emerald-500 px-4 py-3.5 font-extrabold text-[#06130d] shadow-lg shadow-emerald-950/30 transition hover:-translate-y-0.5 hover:bg-emerald-400 disabled:opacity-50">
            {estaEnviando ? "A entrar..." : "Entrar"}
          </button>
          <p className="mt-6 text-center text-sm text-white/65">Ainda não tens conta? <Link href="/conta/criar" className="font-bold text-emerald-300 underline-offset-4 hover:underline">Cria agora</Link></p>
        </form>
      </div>
    </main>
  );
}

"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import MolduraAuth from "@/componentes/MolduraAuth";
import { criarConta } from "../acoes";

const campo =
  "w-full rounded-xl border border-white/10 bg-white/[0.07] px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-emerald-400/60 focus:bg-white/10 focus:ring-2 focus:ring-emerald-400/20";

export default function PaginaCriarConta() {
  const [erro, aoEnviar, estaEnviando] = useActionState(criarConta, null);
  return (
    <MolduraAuth
      etiqueta="Junte-se a nós"
      titulo={
        <>
          Cria a tua conta<span className="text-amber-300">.</span>
        </>
      }
      descricao="Acompanha os teus pedidos e favoritos num só lugar."
    >
      <form action={aoEnviar}>
        <label htmlFor="nome" className="mb-1 block text-xs font-bold text-white/80">Nome completo</label>
        <input id="nome" name="nome" required autoComplete="name" placeholder="O teu nome" className={`${campo} mb-2.5`} />

        <label htmlFor="telefone" className="mb-1 block text-xs font-bold text-white/80">Telefone</label>
        <input id="telefone" name="telefone" required autoComplete="tel" placeholder="84xxxxxxx" className={`${campo} mb-2.5`} />

        <label htmlFor="email" className="mb-1 block text-xs font-bold text-white/80">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" placeholder="teu@email.com" className={`${campo} mb-2.5`} />

        <label htmlFor="senha" className="mb-1 block text-xs font-bold text-white/80">Senha</label>
        <input id="senha" name="senha" type="password" required minLength={6} autoComplete="new-password" placeholder="Pelo menos 6 caracteres" className={`${campo} mb-3`} />

        {erro && (
          <p className="mb-3 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-2.5 text-sm text-red-200">{erro}</p>
        )}

        <button
          type="submit"
          disabled={estaEnviando}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 font-extrabold text-[#04110b] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {estaEnviando && <Loader2 size={17} className="animate-spin" />}
          {estaEnviando ? "A criar conta..." : "Criar a minha conta"}
        </button>

        <p className="mt-3.5 text-center text-sm text-white/65">
          Já tens conta?{" "}
          <Link href="/conta/entrar" className="font-bold text-emerald-300 underline-offset-4 hover:underline">
            Entra aqui
          </Link>
        </p>
      </form>
    </MolduraAuth>
  );
}

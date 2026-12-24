"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import MolduraAuth from "@/componentes/MolduraAuth";
import { entrarCliente } from "../acoes";

const campo =
  "w-full rounded-xl border border-white/10 bg-white/[0.07] px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-emerald-400/60 focus:bg-white/10 focus:ring-2 focus:ring-emerald-400/20";

export default function PaginaEntrarCliente() {
  const [erro, aoEnviar, estaEnviando] = useActionState(entrarCliente, null);
  return (
    <MolduraAuth
      etiqueta="Bem-vindo de volta"
      titulo={
        <>
          A tua conta<span className="text-amber-300">.</span>
        </>
      }
      descricao="Entra para acompanhar os teus pedidos e favoritos."
    >
      <form action={aoEnviar}>
        <label htmlFor="email" className="mb-1.5 block text-xs font-bold text-white/80">Email</label>
        <input id="email" name="email" type="email" required autoComplete="username" placeholder="teu@email.com" className={`${campo} mb-3.5`} />

        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="senha" className="block text-xs font-bold text-white/80">Senha</label>
          <Link href="/conta/esqueci-senha" className="text-xs font-bold text-emerald-300 hover:underline">
            Esqueceste a senha?
          </Link>
        </div>
        <input id="senha" name="senha" type="password" required autoComplete="current-password" placeholder="A tua senha" className={`${campo} mb-4`} />

        {erro && (
          <p className="mb-3 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-2.5 text-sm text-red-200">{erro}</p>
        )}

        <button
          type="submit"
          disabled={estaEnviando}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 font-extrabold text-[#04110b] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {estaEnviando && <Loader2 size={17} className="animate-spin" />}
          {estaEnviando ? "A entrar..." : "Entrar"}
        </button>

        <p className="mt-4 text-center text-sm text-white/65">
          Ainda não tens conta?{" "}
          <Link href="/conta/criar" className="font-bold text-emerald-300 underline-offset-4 hover:underline">
            Cria agora
          </Link>
        </p>
      </form>
    </MolduraAuth>
  );
}

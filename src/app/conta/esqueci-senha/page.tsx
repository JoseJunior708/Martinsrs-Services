"use client";

import { useActionState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import MolduraAuth from "@/componentes/MolduraAuth";
import { solicitarRedefinicaoSenha } from "../acoes";

const campo =
  "w-full rounded-xl border border-white/10 bg-white/[0.07] px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-emerald-400/60 focus:bg-white/10 focus:ring-2 focus:ring-emerald-400/20";

export default function PaginaEsqueciSenha() {
  const [estado, aoEnviar, estaEnviando] = useActionState(solicitarRedefinicaoSenha, null);
  const sucesso = estado === "success";

  return (
    <MolduraAuth
      etiqueta="Recuperar acesso"
      titulo={
        <>
          Esqueceste-te da <span className="text-amber-300">senha?</span>
        </>
      }
      descricao="Indica o teu email e enviamos-te um link para criares uma nova senha."
    >
      {!sucesso && (
        <form action={aoEnviar}>
          <label htmlFor="email" className="mb-1.5 block text-xs font-bold text-white/80">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="teu@email.com" className={`${campo} mb-4`} />

          {estado && !sucesso && (
            <p className="mb-4 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">{estado}</p>
          )}

          <button
            type="submit"
            disabled={estaEnviando}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 font-extrabold text-[#04110b] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {estaEnviando ? <Loader2 size={17} className="animate-spin" /> : <Mail size={17} />}
            {estaEnviando ? "A enviar..." : "Enviar link de redefinição"}
          </button>
        </form>
      )}

      {sucesso && (
        <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-5 py-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-400/20 text-emerald-300">
            <CheckCircle2 size={26} />
          </span>
          <h2 className="mt-4 text-lg font-black">Email enviado!</h2>
          <p className="mx-auto mt-1.5 max-w-xs text-sm leading-6 text-white/60">
            Verifica a tua caixa de entrada (e o spam) para o link de redefinição de senha.
          </p>
        </div>
      )}

      <p className="mt-4 text-center text-sm text-white/65">
        <Link href="/conta/entrar" className="font-bold text-emerald-300 underline-offset-4 hover:underline">
          Voltar ao login
        </Link>
      </p>
    </MolduraAuth>
  );
}

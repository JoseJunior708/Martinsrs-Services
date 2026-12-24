"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, ShieldAlert } from "lucide-react";
import MolduraAuth from "@/componentes/MolduraAuth";
import { redefinirSenha } from "../acoes";
import { criarClienteNavegador } from "@/lib/supabase/client";

const campo =
  "w-full rounded-xl border border-white/10 bg-white/[0.07] px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-emerald-400/60 focus:bg-white/10 focus:ring-2 focus:ring-emerald-400/20";

export default function PaginaRedefinirSenha() {
  const [erro, aoEnviar, estaEnviando] = useActionState(redefinirSenha, null);
  const [tokensValidos, setTokensValidos] = useState(false);
  const [verificando, setVerificando] = useState(true);

  useEffect(() => {
    async function verificarSessaoDeRecuperacao() {
      try {
        const supabase = criarClienteNavegador();
        const { data } = await supabase.auth.getSession();
        setTokensValidos(Boolean(data.session?.user));
      } catch {
        setTokensValidos(false);
      } finally {
        setVerificando(false);
      }
    }
    void verificarSessaoDeRecuperacao();
  }, []);

  if (erro === "success") {
    return (
      <MolduraAuth
        etiqueta="Tudo pronto"
        titulo={
          <>
            Senha <span className="text-emerald-300">atualizada</span>
          </>
        }
        descricao="Já podes entrar na tua conta com a nova senha."
      >
        <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-5 py-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-400/20 text-emerald-300">
            <CheckCircle2 size={26} />
          </span>
          <Link
            href="/conta/entrar"
            className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-emerald-500 px-4 py-3 font-extrabold text-[#04110b] transition hover:bg-emerald-400"
          >
            Entrar na minha conta
          </Link>
        </div>
      </MolduraAuth>
    );
  }

  if (verificando) {
    return (
      <MolduraAuth
        etiqueta="Recuperar acesso"
        titulo={
          <>
            A verificar o <span className="text-amber-300">link</span>
          </>
        }
        descricao="Só um momento enquanto confirmamos o teu pedido de redefinição."
      >
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-10 text-white/70">
          <Loader2 size={20} className="animate-spin text-emerald-300" />
          <span className="text-sm font-semibold">A verificar link...</span>
        </div>
      </MolduraAuth>
    );
  }

  if (!tokensValidos) {
    return (
      <MolduraAuth
        etiqueta="Recuperar acesso"
        titulo={
          <>
            Link inválido ou <span className="text-amber-300">expirado</span>
          </>
        }
        descricao="Este link de redefinição já não é válido. Pede um novo."
      >
        <div className="rounded-2xl border border-red-400/20 bg-red-500/10 px-5 py-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-red-500/15 text-red-200">
            <ShieldAlert size={26} />
          </span>
          <Link
            href="/conta/esqueci-senha"
            className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-emerald-500 px-4 py-3 font-extrabold text-[#04110b] transition hover:bg-emerald-400"
          >
            Pedir novo link
          </Link>
        </div>
      </MolduraAuth>
    );
  }

  return (
    <MolduraAuth
      etiqueta="Recuperar acesso"
      titulo={
        <>
          Define a tua <span className="text-amber-300">nova senha</span>
        </>
      }
      descricao="Escolhe uma senha com pelo menos 6 caracteres."
    >
      <form action={aoEnviar}>
        <label htmlFor="senha" className="mb-1.5 block text-xs font-bold text-white/80">Nova senha</label>
        <input id="senha" name="senha" type="password" required minLength={6} autoComplete="new-password" placeholder="Pelo menos 6 caracteres" className={`${campo} mb-3`} />

        <label htmlFor="confirmarSenha" className="mb-1.5 block text-xs font-bold text-white/80">Confirmar nova senha</label>
        <input id="confirmarSenha" name="confirmarSenha" type="password" required minLength={6} autoComplete="new-password" placeholder="Repete a nova senha" className={`${campo} mb-4`} />

        {erro && (
          <p className="mb-4 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">{erro}</p>
        )}

        <button
          type="submit"
          disabled={estaEnviando}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 font-extrabold text-[#04110b] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {estaEnviando && <Loader2 size={17} className="animate-spin" />}
          {estaEnviando ? "A redefinir..." : "Redefinir senha"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-white/65">
        <Link href="/conta/entrar" className="font-bold text-emerald-300 underline-offset-4 hover:underline">
          Voltar ao login
        </Link>
      </p>
    </MolduraAuth>
  );
}

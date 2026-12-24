import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

export default function MolduraAuth({
  etiqueta,
  titulo,
  descricao,
  children,
}: {
  etiqueta: string;
  titulo: ReactNode;
  descricao: string;
  children: ReactNode;
}) {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#07140e] text-white">
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <Image
          src="/imagens/fundo-login-sapatilha.png"
          alt=""
          aria-hidden
          fill
          priority
          sizes="100vw"
          className="object-contain object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04110b] via-[#04110b]/80 to-transparent" />
      </div>
      <div className="pointer-events-none absolute inset-0 fundo-gradiente-animado opacity-60 lg:hidden" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-dvh w-full max-w-6xl flex-col justify-center px-4 py-4 sm:px-6 lg:px-8">
        <section className="w-full max-w-[430px]">
          <Link
            href="/"
            className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white/65 transition hover:text-white"
          >
            <ArrowLeft size={15} />
            Voltar ao website
          </Link>

          <div className="rounded-[1.5rem] border border-white/10 bg-[#0a1c15]/85 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-6">
            <p className="text-[11px] font-black uppercase tracking-[0.26em] text-emerald-300">{etiqueta}</p>
            <h1 className="mt-1.5 text-2xl font-black tracking-tight sm:text-[1.9rem] sm:leading-tight">{titulo}</h1>
            <p className="mt-1.5 text-sm leading-6 text-white/60">{descricao}</p>
            <div className="mt-5">{children}</div>
          </div>
        </section>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Camera } from "lucide-react";
import BarraNavegacao from "@/componentes/BarraNavegacaoContainer";
import GaleriaCatalogo from "@/componentes/GaleriaCatalogo";
import Rodape from "@/componentes/Rodape";
import { CATALOGO_VISUAL } from "@/lib/catalogo-inicial";

export const metadata: Metadata = {
  title: "Catálogo fotográfico — Martinrs Services",
  description: "Fotografias reais de viaturas, telemóveis, sapatilhas, eletrónica, áudio, casa e acessórios disponíveis na Martinrs Services.",
};

export default function PaginaCatalogo() {
  return (
    <main className="min-h-screen bg-[#f6f5f1]">
      <BarraNavegacao />
      <section className="relative overflow-hidden bg-[#04110b] text-white">
        <div className="pointer-events-none absolute inset-0 fundo-gradiente-animado opacity-90" />
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-amber-300/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/55 transition hover:text-white"
          >
            <ArrowLeft size={14} />
            Voltar ao início
          </Link>
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.26em] text-emerald-300">Martinrs Services</p>
              <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
                Catálogo <span className="text-amber-300">fotográfico</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/60">
                Fotografias reais de produtos disponíveis, com preços em MT. Os produtos vêm da África do Sul
                para Moçambique: o levantamento é feito na Junta ou combinado pelo WhatsApp.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-bold text-white/75 sm:self-auto">
              <Camera size={14} className="text-amber-300" />
              {CATALOGO_VISUAL.length} fotografias
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <GaleriaCatalogo />
      </div>
      <Rodape />
    </main>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { NUMERO_WHATSAPP } from "@/lib/config";
import BotaoIma from "./BotaoIma";

const PASSOS = [
  { numero: "01", titulo: "Escolhe os produtos", texto: "Explora os departamentos e adiciona ao pedido os artigos que precisas." },
  { numero: "02", titulo: "Segura para confirmar", texto: "Mantém o botão premido e enviamos o resumo do pedido para o WhatsApp." },
  { numero: "03", titulo: "Paga o sinal e levanta", texto: "Confirmamos o pagamento por M-Pesa ou e-Mola. Os produtos vêm da África do Sul; levantas na Junta ou combinamos a entrega pelo WhatsApp." },
];

export default function BannerEncomenda() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-4 pt-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#07140e] px-6 py-12 text-white sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute inset-0 fundo-gradiente-animado opacity-75" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.26em] text-emerald-300">Como funciona</p>
            <h2 className="mt-3 max-w-lg text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Do clique ao levantamento, em três passos.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/60">
              Sem burocracia. Escolhes, seguras para confirmar e nós tratamos do resto diretamente contigo.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <BotaoIma>
                <a
                  href={`https://wa.me/${NUMERO_WHATSAPP}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3.5 text-sm font-extrabold text-[#07140e] shadow-lg shadow-black/20 transition hover:bg-amber-200"
                >
                  <MessageCircle size={17} />
                  Encomendar no WhatsApp
                </a>
              </BotaoIma>
              <BotaoIma forca={0.22}>
                <Link
                  href="/catalogo"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10"
                >
                  Explorar catálogo
                  <ArrowRight size={15} className="text-amber-300 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </BotaoIma>
            </div>
          </div>

          <ol className="space-y-3">
            {PASSOS.map((passo, indice) => (
              <motion.li
                key={passo.numero}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: indice * 0.1, ease: "easeOut" }}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur"
              >
                <span className="text-2xl font-black leading-none text-amber-300">{passo.numero}</span>
                <div>
                  <p className="font-bold text-white">{passo.titulo}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/55">{passo.texto}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

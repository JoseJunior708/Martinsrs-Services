"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const imagens = [
  { src: "/imagens/smartphone-premium.jpg", titulo: "Smartphones", detalhe: "Tecnologia para o dia a dia" },
  { src: "/imagens/portatil.jpg", titulo: "Computadores", detalhe: "Produtividade e desempenho" },
  { src: "/imagens/coluna.jpg", titulo: "Som e áudio", detalhe: "Leva a música contigo" },
  { src: "/imagens/consolas.jpg", titulo: "Consolas", detalhe: "Diversão para todos os momentos" },
  { src: "/imagens/acessorios.jpg", titulo: "Acessórios", detalhe: "Pequenos detalhes, grande utilidade" },
  { src: "/imagens/eletrodomesticos.jpg", titulo: "Eletrodomésticos", detalhe: "Soluções para a tua casa" },
  { src: "/imagens/automovel-azul.jpg", titulo: "Automóveis", detalhe: "Opções para diferentes necessidades" },
  { src: "/imagens/sapatilha-destaque.webp", titulo: "Sapatilha em destaque", detalhe: "Um dos nossos destaques de calçado" },
];

export default function GaleriaDestaques() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-7">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">MartinRS Services</p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-black tracking-tight text-slate-950">Descobre o que temos para ti</h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-500">Uma seleção de produtos e oportunidades para diferentes estilos de vida.</p>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
        {imagens.map((item, index) => (
          <motion.article
            key={item.src}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: (index % 4) * 0.06 }}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
              <Image src={item.src} alt={item.titulo} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 300px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70" />
            </div>
            <div className="p-3 sm:p-4">
              <h3 className="font-bold text-sm sm:text-base text-slate-900">{item.titulo}</h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">{item.detalhe}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

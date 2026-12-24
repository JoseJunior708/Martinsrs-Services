"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Categoria } from "@/tipos";
import { capaParaCategoria, iconeParaCategoria } from "@/lib/visual";

export default function Departamentos({
  categorias,
  contagens,
}: {
  categorias: Categoria[];
  contagens: Record<string, number>;
}) {
  return (
    <section id="departamentos" className="mx-auto max-w-7xl scroll-mt-32 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.26em] text-emerald-700">Departamentos</p>
          <h2 className="mt-2 max-w-xl text-3xl font-black leading-tight tracking-tight text-[#0b1f17] sm:text-4xl">
            Um espaço para cada necessidade.
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#0b1f17]/55">
            Do sofá da sala às sapatilhas do dia a dia, do telemóvel à tinta da obra — tudo organizado para encontrares rápido.
          </p>
        </div>
        <Link
          href="/catalogo"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-bold text-[#0b1f17] transition hover:border-emerald-700/40 hover:text-emerald-800"
        >
          Ver catálogo fotográfico
          <ArrowUpRight size={15} />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categorias.map((categoria, indice) => {
          const Icone = iconeParaCategoria(categoria.id);
          const capa = categoria.imagem ?? capaParaCategoria(categoria.id);
          const quantidade = contagens[categoria.id] ?? 0;
          return (
            <motion.div
              key={categoria.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (indice % 3) * 0.07, ease: "easeOut" }}
            >
              <Link
                href={`/categoria/${categoria.id}`}
                className="group relative block h-64 overflow-hidden rounded-[1.75rem] bg-[#07140e] text-white shadow-sm transition-shadow duration-500 hover:shadow-2xl hover:shadow-emerald-950/20 sm:h-72"
              >
                <Image
                  src={capa}
                  alt={categoria.titulo}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                  className="object-cover opacity-85 transition duration-700 ease-out group-hover:scale-110 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04110b] via-[#04110b]/50 to-[#04110b]/5" />

                <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-300 text-[#07140e] shadow-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Icone size={19} strokeWidth={2.4} />
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[11px] font-bold text-white/85 backdrop-blur">
                    {quantidade} {quantidade === 1 ? "produto" : "produtos"}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="text-xl font-black tracking-tight sm:text-[1.35rem]">{categoria.titulo}</h3>
                  {categoria.descricao && (
                    <p className="mt-1 line-clamp-2 max-w-[92%] text-xs leading-relaxed text-white/65">{categoria.descricao}</p>
                  )}
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-amber-300">
                    Explorar
                    <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

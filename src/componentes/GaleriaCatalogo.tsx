"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from "lucide-react";
import { CATALOGO_VISUAL } from "@/lib/catalogo-inicial";
import { formatarMoeda, NUMERO_WHATSAPP } from "@/lib/config";

const CATEGORIAS = [
  { id: "todos", titulo: "Todos" },
  { id: "automoveis", titulo: "Viaturas" },
  { id: "telemoveis", titulo: "Telemóveis" },
  { id: "calcado", titulo: "Sapatilhas" },
  { id: "eletronica", titulo: "Eletrónica" },
  { id: "audio-video", titulo: "Áudio & TV" },
  { id: "casa", titulo: "Casa" },
  { id: "acessorios", titulo: "Acessórios" },
];

export default function GaleriaCatalogo({ categoriaInicial = "todos" }: { categoriaInicial?: string }) {
  const [filtro, setFiltro] = useState(categoriaInicial);
  const [ativoId, setAtivoId] = useState<string | null>(null);

  const itens = useMemo(
    () => (filtro === "todos" ? CATALOGO_VISUAL : CATALOGO_VISUAL.filter((item) => item.categoria === filtro)),
    [filtro]
  );

  const indiceAtivo = ativoId ? itens.findIndex((item) => item.id === ativoId) : -1;
  const itemAtivo = indiceAtivo >= 0 ? itens[indiceAtivo] : null;

  const navegar = (delta: number) => {
    if (indiceAtivo < 0) return;
    const proximo = (indiceAtivo + delta + itens.length) % itens.length;
    setAtivoId(itens[proximo].id);
  };

  useEffect(() => {
    if (indiceAtivo < 0) return;
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAtivoId(null);
      if (evento.key === "ArrowRight") setAtivoId(itens[(indiceAtivo + 1) % itens.length].id);
      if (evento.key === "ArrowLeft") setAtivoId(itens[(indiceAtivo - 1 + itens.length) % itens.length].id);
    };
    window.addEventListener("keydown", aoTeclar);
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", aoTeclar);
      document.body.style.overflow = overflowAnterior;
    };
  }, [indiceAtivo, itens]);

  return (
    <section aria-labelledby="catalogo-fotografico">
      <div className="mb-7 flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIAS.map((categoria) => {
            const quantidade = categoria.id === "todos"
              ? CATALOGO_VISUAL.length
              : CATALOGO_VISUAL.filter((item) => item.categoria === categoria.id).length;
            if (quantidade === 0) return null;
            const selecionada = filtro === categoria.id;
            return (
              <motion.button
                key={categoria.id}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => { setFiltro(categoria.id); setAtivoId(null); }}
                className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${
                  selecionada
                    ? "border-[#07140e] bg-[#07140e] text-white shadow-md"
                    : "border-black/10 bg-white text-[#0b1f17]/70 hover:border-emerald-700/40 hover:text-emerald-800"
                }`}
              >
                {categoria.titulo}
                <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${selecionada ? "bg-amber-300 text-[#07140e]" : "bg-[#f1efe8] text-[#0b1f17]/50"}`}>
                  {quantidade}
                </span>
              </motion.button>
            );
          })}
        </div>
        <p className="text-xs font-semibold text-[#0b1f17]/45">
          A mostrar {itens.length} {itens.length === 1 ? "fotografia" : "fotografias"} · toca para ampliar
        </p>
      </div>

      <div className="columns-2 gap-4 sm:columns-3 xl:columns-4">
        {itens.map((item, indice) => (
          <motion.button
            key={item.id}
            type="button"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: (indice % 8) * 0.035, ease: "easeOut" }}
            onClick={() => setAtivoId(item.id)}
            className="group relative mb-4 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-2xl border border-black/5 bg-white p-2 text-left shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-emerald-950/10"
            aria-label={`Ampliar ${item.nome} por ${formatarMoeda(item.preco)}`}
          >
            <div className={`relative w-full overflow-hidden rounded-xl bg-[#efede6] ${indice % 5 === 2 ? "aspect-square" : "aspect-[4/5]"}`}>
              <Image
                src={item.imagem}
                alt={`${item.nome} — catálogo Martinrs Services`}
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 23vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-[#0b1f17] opacity-0 shadow transition duration-300 group-hover:opacity-100">
                <Expand size={14} />
              </span>
            </div>
            <div className="px-1.5 pb-1 pt-2.5">
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-bold leading-snug text-[#0b1f17]">{item.nome}</span>
                <span className="shrink-0 text-xs font-black text-emerald-700">{formatarMoeda(item.preco)}</span>
              </div>
              <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-[#0b1f17]/50">{item.descricao}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {itemAtivo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex flex-col bg-black/95 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={itemAtivo.nome}
          >
            <div className="flex items-center justify-between px-5 py-4 text-white">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                Martinrs Services · {indiceAtivo + 1} / {itens.length}
              </span>
              <button
                type="button"
                onClick={() => setAtivoId(null)}
                aria-label="Fechar fotografia"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <X size={19} />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16">
              <button
                type="button"
                onClick={() => navegar(-1)}
                aria-label="Fotografia anterior"
                className="absolute left-2 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20 sm:left-5"
              >
                <ChevronLeft size={22} />
              </button>

              <motion.div
                key={itemAtivo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative h-[68vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-black/40"
              >
                <Image
                  src={itemAtivo.imagem}
                  alt={`${itemAtivo.nome} — catálogo Martinrs Services`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                  priority
                />
              </motion.div>

              <button
                type="button"
                onClick={() => navegar(1)}
                aria-label="Próxima fotografia"
                className="absolute right-2 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20 sm:right-5"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="px-6 pb-7 text-center text-white">
              <p className="text-base font-black sm:text-lg">{itemAtivo.nome}</p>
              <p className="mx-auto mt-1.5 max-w-2xl text-xs leading-5 text-white/65 sm:text-sm">{itemAtivo.descricao}</p>
              <p className="mt-3 text-lg font-black text-amber-300">{formatarMoeda(itemAtivo.preco)}</p>
              <a
                href={`https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(`Olá, Martinrs Services! Tenho interesse em: ${itemAtivo.nome} — ${formatarMoeda(itemAtivo.preco)}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-2.5 text-sm font-extrabold text-[#07140e] transition hover:bg-amber-200"
              >
                <MessageCircle size={16} />
                Encomendar no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

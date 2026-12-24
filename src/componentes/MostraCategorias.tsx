"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Categoria, Produto } from "@/tipos";
import CartaoProduto from "./CartaoProduto";
import { EsqueletoGrade } from "./Esqueleto";

export default function MostraCategorias({
  produtos,
  categorias,
  percentualSinal,
}: {
  produtos: Produto[];
  categorias: Categoria[];
  percentualSinal: number;
}) {
  const [ativa, setAtiva] = useState("todos");
  const [aCarregar, setACarregar] = useState(false);
  const temporizadorRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (temporizadorRef.current) window.clearTimeout(temporizadorRef.current);
    };
  }, []);

  const abas = useMemo(() => {
    const usadas = categorias.filter((categoria) => produtos.some((produto) => produto.categoriaId === categoria.id));
    return [{ id: "todos", titulo: "Todos" }, ...usadas.map((categoria) => ({ id: categoria.id, titulo: categoria.titulo }))];
  }, [categorias, produtos]);

  const produtosDaAba = useMemo(() => {
    const base = ativa === "todos" ? produtos : produtos.filter((produto) => produto.categoriaId === ativa);
    const ordenados = [...base].sort((a, b) => Number(Boolean(b.destaque)) - Number(Boolean(a.destaque)));
    return ordenados.slice(0, 8);
  }, [ativa, produtos]);

  const totalDaAba = ativa === "todos" ? produtos.length : produtos.filter((produto) => produto.categoriaId === ativa).length;
  const categoriaAtiva = categorias.find((categoria) => categoria.id === ativa);

  const trocarAba = (id: string) => {
    if (id === ativa) return;
    setAtiva(id);
    setACarregar(true);
    if (temporizadorRef.current) window.clearTimeout(temporizadorRef.current);
    temporizadorRef.current = window.setTimeout(() => setACarregar(false), 300);
  };

  return (
    <section id="produtos" className="mx-auto max-w-7xl scroll-mt-32 px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.26em] text-emerald-700">Montra por departamento</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-black leading-tight tracking-tight text-[#0b1f17] sm:text-4xl">
            Diferentes produtos, separados por categoria.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#0b1f17]/55">
            Roupas, viaturas, telemóveis, tintas, casa e muito mais. Escolhe uma categoria e adiciona diretamente ao teu pedido.
          </p>
        </div>
        <span className="hidden shrink-0 rounded-full border border-black/5 bg-white px-4 py-2 text-xs font-bold text-[#0b1f17]/55 shadow-sm lg:inline">
          {produtos.length} produtos na montra
        </span>
      </div>

      <div className="mb-7 flex flex-wrap gap-1.5 rounded-[1.6rem] border border-black/5 bg-white p-1.5 shadow-sm sm:inline-flex sm:flex-nowrap sm:overflow-x-auto sm:max-w-full no-scrollbar">
        {abas.map((aba) => {
          const selecionada = aba.id === ativa;
          return (
            <button
              key={aba.id}
              type="button"
              onClick={() => trocarAba(aba.id)}
              className={`relative shrink-0 cursor-pointer rounded-full px-4 py-2.5 text-[13px] font-bold transition-colors duration-300 ${
                selecionada ? "text-white" : "text-[#0b1f17]/60 hover:text-[#0b1f17]"
              }`}
            >
              {selecionada && (
                <motion.span
                  layoutId="aba-produtos"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#07140e] shadow-md shadow-emerald-950/15"
                />
              )}
              <span className="relative z-10 whitespace-nowrap">{aba.titulo}</span>
            </button>
          );
        })}
      </div>

      <div className="min-h-[420px]">
        <AnimatePresence mode="wait" initial={false}>
          {aCarregar ? (
            <motion.div
              key="carregando"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <EsqueletoGrade quantidade={4} colunas="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" />
            </motion.div>
          ) : (
            <motion.div
              key={ativa}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              {produtosDaAba.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {produtosDaAba.map((produto, indice) => (
                    <motion.div
                      key={produto.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: indice * 0.045, ease: "easeOut" }}
                    >
                      <CartaoProduto produto={produto} percentualSinal={percentualSinal} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="grid place-items-center rounded-[1.75rem] border border-dashed border-black/10 bg-white/60 py-16 text-center">
                  <p className="text-sm font-bold text-[#0b1f17]/60">Ainda não há produtos nesta categoria.</p>
                  <Link href="/catalogo" className="mt-3 text-sm font-bold text-emerald-700 hover:underline">
                    Explorar catálogo fotográfico
                  </Link>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs font-semibold text-[#0b1f17]/45">
          A mostrar {produtosDaAba.length} de {totalDaAba} {totalDaAba === 1 ? "produto" : "produtos"}
          {categoriaAtiva ? ` em ${categoriaAtiva.titulo}` : " em todos os departamentos"}.
        </p>
        <Link
          href={categoriaAtiva ? `/categoria/${categoriaAtiva.id}` : "/catalogo"}
          className="group inline-flex items-center gap-2 rounded-full bg-[#07140e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0e2b1f]"
        >
          {categoriaAtiva ? `Ver tudo em ${categoriaAtiva.titulo}` : "Abrir catálogo fotográfico"}
          <ArrowRight size={15} className="text-amber-300 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}

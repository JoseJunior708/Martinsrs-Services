"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

function paginasVisiveis(atual: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, indice) => indice + 1);
  const conjunto = new Set<number>([1, total, atual - 1, atual, atual + 1]);
  const ordenadas = [...conjunto].filter((pagina) => pagina >= 1 && pagina <= total).sort((a, b) => a - b);
  const resultado: (number | "…")[] = [];
  ordenadas.forEach((pagina, indice) => {
    if (indice > 0 && pagina - ordenadas[indice - 1] > 1) resultado.push("…");
    resultado.push(pagina);
  });
  return resultado;
}

export default function Paginacao({ paginaAtual, totalPaginas }: { paginaAtual: number; totalPaginas: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPaginas <= 1) return null;

  const irPara = (pagina: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("pagina", String(pagina));
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <nav aria-label="Paginação" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        onClick={() => irPara(paginaAtual - 1)}
        disabled={paginaAtual <= 1}
        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-black/5 bg-white px-4 py-2.5 text-sm font-bold text-[#0b1f17] shadow-sm transition hover:border-emerald-700/30 hover:text-emerald-800 disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronLeft size={16} />
        <span className="hidden sm:inline">Anterior</span>
      </motion.button>

      <div className="flex items-center gap-1.5">
        {paginasVisiveis(paginaAtual, totalPaginas).map((pagina, indice) =>
          pagina === "…" ? (
            <span key={`reticencias-${indice}`} className="px-1 text-sm font-bold text-[#0b1f17]/35">…</span>
          ) : (
            <motion.button
              key={pagina}
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => irPara(pagina)}
              aria-current={pagina === paginaAtual ? "page" : undefined}
              className={`grid h-10 w-10 cursor-pointer place-items-center rounded-full text-sm font-black transition ${
                pagina === paginaAtual
                  ? "bg-[#07140e] text-amber-300 shadow-md"
                  : "border border-black/5 bg-white text-[#0b1f17]/65 hover:text-[#0b1f17]"
              }`}
            >
              {pagina}
            </motion.button>
          )
        )}
      </div>

      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        onClick={() => irPara(paginaAtual + 1)}
        disabled={paginaAtual >= totalPaginas}
        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-black/5 bg-white px-4 py-2.5 text-sm font-bold text-[#0b1f17] shadow-sm transition hover:border-emerald-700/30 hover:text-emerald-800 disabled:cursor-not-allowed disabled:opacity-35"
      >
        <span className="hidden sm:inline">Próxima</span>
        <ChevronRight size={16} />
      </motion.button>
    </nav>
  );
}

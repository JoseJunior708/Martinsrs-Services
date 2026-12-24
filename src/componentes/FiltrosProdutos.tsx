"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ArrowDownWideNarrow, Loader2, RotateCcw, SlidersHorizontal } from "lucide-react";

export default function FiltrosProdutos() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [aNavegar, iniciar] = useTransition();
  const [precoMin, setPrecoMin] = useState(searchParams.get("precoMin") ?? "");
  const [precoMax, setPrecoMax] = useState(searchParams.get("precoMax") ?? "");

  useEffect(() => {
    setPrecoMin(searchParams.get("precoMin") ?? "");
    setPrecoMax(searchParams.get("precoMax") ?? "");
  }, [searchParams]);

  const atualizar = (alteracoes: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [chave, valor] of Object.entries(alteracoes)) {
      if (valor) params.set(chave, valor);
      else params.delete(chave);
    }
    params.delete("pagina");
    iniciar(() => router.push(`${pathname}?${params.toString()}`, { scroll: false }));
  };

  const aplicarPrecos = () => {
    const atualMin = searchParams.get("precoMin") ?? "";
    const atualMax = searchParams.get("precoMax") ?? "";
    if (atualMin === precoMin.trim() && atualMax === precoMax.trim()) return;
    atualizar({ precoMin: precoMin.trim(), precoMax: precoMax.trim() });
  };

  const haFiltros = Boolean(searchParams.get("precoMin") || searchParams.get("precoMax") || searchParams.get("ordenar"));

  const limpar = () => {
    setPrecoMin("");
    setPrecoMax("");
    atualizar({ precoMin: "", precoMax: "", ordenar: "" });
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5 rounded-[1.5rem] border border-black/5 bg-white p-3 shadow-sm">
      <span className="inline-flex items-center gap-2 rounded-full bg-[#f6f5f1] px-3.5 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#0b1f17]/60">
        <SlidersHorizontal size={14} className="text-emerald-700" />
        Filtros
      </span>

      <div className="flex items-center gap-2 rounded-xl border border-transparent bg-[#f6f5f1] px-3 py-1.5 transition focus-within:border-emerald-600/40 focus-within:bg-white">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0b1f17]/40">De</span>
        <input
          type="number"
          min={0}
          inputMode="numeric"
          placeholder="0"
          value={precoMin}
          onChange={(evento) => setPrecoMin(evento.target.value)}
          onBlur={aplicarPrecos}
          onKeyDown={(evento) => { if (evento.key === "Enter") evento.currentTarget.blur(); }}
          aria-label="Preço mínimo em MT"
          className="w-20 bg-transparent text-sm font-bold text-[#0b1f17] outline-none placeholder:text-[#0b1f17]/30"
        />
        <span className="text-xs font-bold text-[#0b1f17]/35">MT</span>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-transparent bg-[#f6f5f1] px-3 py-1.5 transition focus-within:border-emerald-600/40 focus-within:bg-white">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0b1f17]/40">Até</span>
        <input
          type="number"
          min={0}
          inputMode="numeric"
          placeholder="∞"
          value={precoMax}
          onChange={(evento) => setPrecoMax(evento.target.value)}
          onBlur={aplicarPrecos}
          onKeyDown={(evento) => { if (evento.key === "Enter") evento.currentTarget.blur(); }}
          aria-label="Preço máximo em MT"
          className="w-20 bg-transparent text-sm font-bold text-[#0b1f17] outline-none placeholder:text-[#0b1f17]/30"
        />
        <span className="text-xs font-bold text-[#0b1f17]/35">MT</span>
      </div>

      <div className="flex items-center gap-2 rounded-xl bg-[#f6f5f1] px-3 py-2 transition focus-within:bg-white focus-within:ring-1 focus-within:ring-emerald-600/40">
        <ArrowDownWideNarrow size={15} className="text-emerald-700" />
        <select
          value={searchParams.get("ordenar") ?? ""}
          onChange={(evento) => atualizar({ ordenar: evento.target.value })}
          aria-label="Ordenar produtos"
          className="cursor-pointer bg-transparent text-sm font-bold text-[#0b1f17] outline-none"
        >
          <option value="">Mais recentes</option>
          <option value="menor-preco">Menor preço</option>
          <option value="maior-preco">Maior preço</option>
        </select>
      </div>

      {haFiltros && (
        <button
          type="button"
          onClick={limpar}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-50"
        >
          <RotateCcw size={13} />
          Limpar
        </button>
      )}

      {aNavegar && <Loader2 size={16} className="animate-spin text-emerald-700" />}
    </div>
  );
}

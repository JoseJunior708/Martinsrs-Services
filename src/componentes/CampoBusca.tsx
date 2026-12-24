"use client";

import { ArrowRight, Search } from "lucide-react";

export default function CampoBusca({ termoInicial = "" }: { termoInicial?: string }) {
  return (
    <form action="/busca" method="get" className="relative mx-auto w-full max-w-2xl">
      <Search size={20} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-white/45" />
      <input
        type="search"
        name="q"
        defaultValue={termoInicial}
        placeholder="Procura sapatilhas, carro, telemóvel, tintas…"
        aria-label="Pesquisar produtos"
        className="h-16 w-full rounded-full border border-white/15 bg-white/10 pl-14 pr-32 text-base font-medium text-white outline-none backdrop-blur transition placeholder:text-white/40 focus:border-amber-300/60 focus:bg-white/15 sm:pr-36"
      />
      <button
        type="submit"
        className="absolute right-2 top-1/2 inline-flex h-12 -translate-y-1/2 cursor-pointer items-center gap-2 rounded-full bg-amber-300 px-5 text-sm font-extrabold text-[#07140e] transition hover:bg-amber-200 sm:px-6"
      >
        Buscar
        <ArrowRight size={16} />
      </button>
    </form>
  );
}

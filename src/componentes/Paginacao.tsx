"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Paginacao({ paginaAtual, totalPaginas }: { paginaAtual: number; totalPaginas: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPaginas <= 1) return null;

  const irPara = (pagina: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("pagina", String(pagina));
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex items-center justify-center gap-4 mt-10">
      <button onClick={() => irPara(paginaAtual - 1)} disabled={paginaAtual <= 1} className="p-2 rounded-lg border border-gray-200 disabled:opacity-30 hover:bg-gray-50">
        <ChevronLeft size={18} />
      </button>
      <span className="text-sm text-gray-600">Página {paginaAtual} de {totalPaginas}</span>
      <button onClick={() => irPara(paginaAtual + 1)} disabled={paginaAtual >= totalPaginas} className="p-2 rounded-lg border border-gray-200 disabled:opacity-30 hover:bg-gray-50">
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

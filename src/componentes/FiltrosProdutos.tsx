"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";

export default function FiltrosProdutos() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const atualizarParam = (chave: string, valor: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (valor) params.set(chave, valor);
    else params.delete(chave);
    params.delete("pagina");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap gap-3 mb-6 bg-white p-4 rounded-xl border border-gray-100">
      <input type="number" placeholder="Preço mín." defaultValue={searchParams.get("precoMin") ?? ""} onBlur={(e) => atualizarParam("precoMin", e.target.value)} className="w-28 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm" />
      <input type="number" placeholder="Preço máx." defaultValue={searchParams.get("precoMax") ?? ""} onBlur={(e) => atualizarParam("precoMax", e.target.value)} className="w-28 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm" />
      <select defaultValue={searchParams.get("ordenar") ?? ""} onChange={(e) => atualizarParam("ordenar", e.target.value)} className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm">
        <option value="">Mais recentes</option>
        <option value="menor-preco">Menor preço</option>
        <option value="maior-preco">Maior preço</option>
      </select>
    </div>
  );
}

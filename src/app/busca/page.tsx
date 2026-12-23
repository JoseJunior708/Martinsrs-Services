import BarraNavegacao from "@/componentes/BarraNavegacaoContainer";
import CartaoProduto from "@/componentes/CartaoProduto";
import FiltrosProdutos from "@/componentes/FiltrosProdutos";
import Paginacao from "@/componentes/Paginacao";
import Rodape from "@/componentes/Rodape";
import { buscarProdutosPorNome, buscarConfiguracoes } from "@/lib/dados";
import { Suspense } from "react";

export default async function PaginaBusca({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; precoMin?: string; precoMax?: string; ordenar?: string; pagina?: string }>;
}) {
  const { q, precoMin, precoMax, ordenar, pagina } = await searchParams;
  const termo = (q ?? "").trim();

  const [resultado, configuracoes] = await Promise.all([
    termo
      ? buscarProdutosPorNome(termo, {
          precoMin: precoMin ? Number(precoMin) : undefined,
          precoMax: precoMax ? Number(precoMax) : undefined,
          ordenar: ordenar as any,
          pagina: pagina ? Number(pagina) : 1,
        })
      : Promise.resolve({ itens: [], total: 0, pagina: 1, totalPaginas: 1 }),
    buscarConfiguracoes(),
  ]);

  return (
    <main className="min-h-screen bg-gray-50">
      <BarraNavegacao />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{termo ? `Resultados para "${q}"` : "Busque por um produto"}</h1>
        {termo && <p className="text-gray-500 mb-4 text-sm">{resultado.total} {resultado.total === 1 ? "produto encontrado" : "produtos encontrados"}</p>}

        {termo && <Suspense fallback={null}><FiltrosProdutos /></Suspense>}

        {termo && resultado.itens.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Nenhum resultado</h2>
            <p className="text-gray-500">Tenta buscar com outras palavras.</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {resultado.itens.map((produto) => (
            <CartaoProduto key={produto.id} produto={produto} percentualSinal={configuracoes.percentualSinal} />
          ))}
        </div>
        {termo && <Suspense fallback={null}><Paginacao paginaAtual={resultado.pagina} totalPaginas={resultado.totalPaginas} /></Suspense>}
      </div>
      <Rodape />
    </main>
  );
}

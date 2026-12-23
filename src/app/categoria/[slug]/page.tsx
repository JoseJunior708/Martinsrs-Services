import BarraNavegacao from "@/componentes/BarraNavegacaoContainer";
import CartaoProduto from "@/componentes/CartaoProduto";
import FiltrosProdutos from "@/componentes/FiltrosProdutos";
import Paginacao from "@/componentes/Paginacao";
import Rodape from "@/componentes/Rodape";
import { buscarCategorias, buscarSubcategorias, buscarProdutosPorCategoria, buscarConfiguracoes } from "@/lib/dados";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Suspense } from "react";

export default async function PaginaCategoria({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ precoMin?: string; precoMax?: string; ordenar?: string; pagina?: string }>;
}) {
  const { slug } = await params;
  const { precoMin, precoMax, ordenar, pagina } = await searchParams;

  const categorias = await buscarCategorias();
  const categoriaAtual = categorias.find((cat) => cat.id === slug);
  if (!categoriaAtual) notFound();

  const [subcategorias, resultado, configuracoes] = await Promise.all([
    buscarSubcategorias(slug),
    buscarProdutosPorCategoria(slug, {
      precoMin: precoMin ? Number(precoMin) : undefined,
      precoMax: precoMax ? Number(precoMax) : undefined,
      ordenar: ordenar as any,
      pagina: pagina ? Number(pagina) : 1,
    }),
    buscarConfiguracoes(),
  ]);

  return (
    <main className="min-h-screen bg-gray-50">
      <BarraNavegacao />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-4 mb-8 border-b border-gray-200 pb-6">
          <Link href="/" className="p-2 hover:bg-gray-200 rounded-full transition-colors" title="Voltar para a Home">
            <ArrowLeft className="h-6 w-6 text-gray-700" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{categoriaAtual.titulo}</h1>
            <p className="text-gray-500 mt-1 text-sm">
              Mostrando {resultado.itens.length} de {resultado.total} {resultado.total === 1 ? "produto" : "produtos"}
            </p>
          </div>
        </div>

        {subcategorias.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {subcategorias.map((sub) => (
              <Link key={sub.id} href={`/categoria/${sub.id}`} className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium hover:bg-gray-50">
                {sub.titulo}
              </Link>
            ))}
          </div>
        )}

        <Suspense fallback={null}><FiltrosProdutos /></Suspense>

        {resultado.itens.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {resultado.itens.map((produto) => (
                <CartaoProduto key={produto.id} produto={produto} percentualSinal={configuracoes.percentualSinal} />
              ))}
            </div>
            <Suspense fallback={null}><Paginacao paginaAtual={resultado.pagina} totalPaginas={resultado.totalPaginas} /></Suspense>
          </>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold text-gray-800 mb-2">Nenhum produto encontrado</h2>
            <p className="text-gray-500 mb-6">Ainda não cadastramos produtos neste departamento.</p>
            <Link href="/" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors">
              Voltar para Departamentos
            </Link>
          </div>
        )}
      </div>
      <Rodape />
    </main>
  );
}

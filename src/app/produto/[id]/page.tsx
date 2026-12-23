import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import BarraNavegacao from "@/componentes/BarraNavegacaoContainer";
import BotaoFavoritar from "@/componentes/BotaoFavoritar";
import BotaoAdicionarCarrinho from "@/componentes/BotaoAdicionarCarrinho";
import Rodape from "@/componentes/Rodape";
import { buscarProdutoPorId, buscarConfiguracoes } from "@/lib/dados";
import { formatarMoeda } from "@/lib/config";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const produto = await buscarProdutoPorId(id);
  if (!produto) return {};
  return {
    title: `${produto.nome} — Martinrs Services`,
    description: produto.descricao || `${produto.nome} por ${formatarMoeda(produto.preco)}`,
    openGraph: {
      title: produto.nome,
      description: produto.descricao || undefined,
      images: produto.imagemPrincipal ? [produto.imagemPrincipal] : [],
    },
  };
}

export default async function PaginaProduto({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [produto, configuracoes] = await Promise.all([buscarProdutoPorId(id), buscarConfiguracoes()]);
  if (!produto) notFound();

  const valorSinal = produto.preco * configuracoes.percentualSinal;

  return (
    <main className="min-h-screen bg-gray-50">
      <BarraNavegacao />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href={produto.categoriaId ? `/categoria/${produto.categoriaId}` : "/"} className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6">
          <ArrowLeft size={18} /> Voltar
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl border border-gray-100 p-6 sm:p-10">
          <div className="relative w-full h-80 sm:h-96 bg-gray-100 rounded-xl overflow-hidden">
            {produto.imagemPrincipal && (
              <Image src={produto.imagemPrincipal} alt={produto.nome} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            )}
            {!produto.emEstoque && <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">Esgotado</div>}
          </div>

          <div>
            <span className="text-xs text-gray-500 uppercase font-semibold">{produto.categoriaId || "Geral"}</span>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1 mb-4">{produto.nome}</h1>
            {produto.descricao && <p className="text-gray-600 mb-6">{produto.descricao}</p>}
            <p className="text-3xl font-extrabold text-blue-600">{formatarMoeda(produto.preco)}</p>
            <p className="text-sm text-gray-500 mb-6">Sinal necessário: {formatarMoeda(valorSinal)}</p>
            <div className="flex items-center gap-3">
              <div className="flex-1"><BotaoAdicionarCarrinho produto={produto} /></div>
              <BotaoFavoritar produtoId={produto.id} />
            </div>
          </div>
        </div>
      </div>
      <Rodape />
    </main>
  );
}

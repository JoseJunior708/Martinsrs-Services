import Link from "next/link";
import BarraNavegacao from "@/componentes/BarraNavegacaoContainer";
import CartaoProduto from "@/componentes/CartaoProduto";
import HeroAnimado from "@/componentes/HeroAnimado";
import GaleriaDestaques from "@/componentes/GaleriaDestaques";
import GradeAnimada from "@/componentes/GradeAnimada";
import Rodape from "@/componentes/Rodape";
import { buscarCategoriasPrincipais, buscarProdutos, buscarConfiguracoes } from "@/lib/dados";

export default async function PaginaInicial() {
  const [categorias, resultadoProdutos, configuracoes] = await Promise.all([
    buscarCategoriasPrincipais(),
    buscarProdutos({ ordenar: "mais-recente" }),
    buscarConfiguracoes(),
  ]);
  const produtosEmDestaque = resultadoProdutos.itens.filter((p) => p.emEstoque).slice(0, 8);

  return (
    <main className="min-h-screen bg-gray-50">
      <BarraNavegacao />
      <HeroAnimado />
      <GaleriaDestaques />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Departamentos</h2>
        <GradeAnimada className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {categorias.map((categoria) => (
            <Link key={categoria.id} href={`/categoria/${categoria.id}`} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all">
              <p className="font-bold text-gray-900">{categoria.titulo}</p>
              {categoria.descricao && <p className="text-sm text-gray-500 mt-1">{categoria.descricao}</p>}
            </Link>
          ))}
        </GradeAnimada>

        <h2 id="destaques" className="text-xl font-bold text-gray-900 mb-4 scroll-mt-20">Em destaque</h2>
        {produtosEmDestaque.length > 0 ? (
          <GradeAnimada className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {produtosEmDestaque.map((produto) => (
              <CartaoProduto key={produto.id} produto={produto} percentualSinal={configuracoes.percentualSinal} />
            ))}
          </GradeAnimada>
        ) : (
          <p className="text-gray-500">Nenhum produto cadastrado ainda.</p>
        )}
      </div>
      <Rodape />
    </main>
  );
}

import BarraNavegacao from "@/componentes/BarraNavegacaoContainer";
import HeroAnimado from "@/componentes/HeroAnimado";
import FaixaVantagens from "@/componentes/FaixaVantagens";
import Departamentos from "@/componentes/Departamentos";
import MostraCategorias from "@/componentes/MostraCategorias";
import BannerEncomenda from "@/componentes/BannerEncomenda";
import Rodape from "@/componentes/Rodape";
import {
  buscarCategoriasPrincipais,
  buscarConfiguracoes,
  buscarProdutos,
  buscarProdutosParaSugestoes,
} from "@/lib/dados";

export default async function PaginaInicial() {
  const [categorias, configuracoes, resultadoProdutos, produtosMontra] = await Promise.all([
    buscarCategoriasPrincipais(),
    buscarConfiguracoes(),
    buscarProdutos({ ordenar: "mais-recente" }),
    buscarProdutosParaSugestoes(),
  ]);

  const contagens: Record<string, number> = {};
  for (const produto of produtosMontra) {
    contagens[produto.categoriaId] = (contagens[produto.categoriaId] ?? 0) + 1;
  }

  const disponiveis = produtosMontra.filter((produto) => produto.emEstoque);
  const ordenados = [...disponiveis].sort(
    (a, b) => Number(Boolean(b.destaque)) - Number(Boolean(a.destaque)) || Number(Boolean(b.selo)) - Number(Boolean(a.selo))
  );
  const destaques = ordenados.filter((produto) => produto.destaque);
  const cartoesHero = (destaques.length >= 4 ? destaques : ordenados).slice(0, 4);
  const totalProdutos = Math.max(resultadoProdutos.total, produtosMontra.length);

  return (
    <main className="min-h-screen bg-[#f6f5f1]">
      <BarraNavegacao />
      <HeroAnimado produtos={cartoesHero} categorias={categorias} totalProdutos={totalProdutos} />
      <FaixaVantagens />
      <Departamentos categorias={categorias} contagens={contagens} />
      <MostraCategorias produtos={produtosMontra} categorias={categorias} percentualSinal={configuracoes.percentualSinal} />
      <BannerEncomenda />
      <Rodape />
    </main>
  );
}

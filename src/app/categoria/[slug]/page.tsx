import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ChevronRight, Home as HomeIcon, SearchX } from "lucide-react";
import BarraNavegacao from "@/componentes/BarraNavegacaoContainer";
import CartaoProduto from "@/componentes/CartaoProduto";
import FiltrosProdutos from "@/componentes/FiltrosProdutos";
import Paginacao from "@/componentes/Paginacao";
import Rodape from "@/componentes/Rodape";
import GradeAnimada from "@/componentes/GradeAnimada";
import { buscarCategorias, buscarSubcategorias, buscarProdutosPorCategoria, buscarConfiguracoes } from "@/lib/dados";
import { capaParaCategoria, iconeParaCategoria } from "@/lib/visual";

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

  const Icone = iconeParaCategoria(slug);
  const capa = categoriaAtual.imagem ?? capaParaCategoria(slug);
  const chaveAnimacao = `${slug}-${pagina ?? 1}-${ordenar ?? ""}-${precoMin ?? ""}-${precoMax ?? ""}`;
  const principais = categorias.filter((categoria) => !categoria.categoriaPaiId);

  return (
    <main className="min-h-screen bg-[#f6f5f1]">
      <BarraNavegacao />

      <section className="relative overflow-hidden bg-[#04110b] text-white">
        <div className="pointer-events-none absolute inset-0 fundo-gradiente-animado opacity-90" />
        <Image src={capa} alt="" fill sizes="100vw" priority className="object-cover opacity-25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04110b] via-[#04110b]/65 to-[#04110b]/30" />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <nav aria-label="Todos os departamentos" className="flex items-center gap-1.5 text-xs font-semibold text-white/50">
            <Link href="/" className="inline-flex items-center gap-1.5 transition hover:text-white">
              <HomeIcon size={13} />
              Início
            </Link>
            <ChevronRight size={13} className="text-white/25" />
            <span className="text-white/80">{categoriaAtual.titulo}</span>
          </nav>

          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-amber-300 text-[#07140e] shadow-lg">
                <Icone size={24} strokeWidth={2.3} />
              </span>
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.24em] text-emerald-300">Departamento</p>
                <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">{categoriaAtual.titulo}</h1>
                {categoriaAtual.descricao && (
                  <p className="mt-2 max-w-xl text-sm leading-6 text-white/60">{categoriaAtual.descricao}</p>
                )}
              </div>
            </div>
            <span className="self-start rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-bold text-white/80 backdrop-blur sm:self-auto">
              {resultado.total} {resultado.total === 1 ? "produto" : "produtos"}
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          <Link
            href="/"
            className="shrink-0 rounded-full border border-black/5 bg-white px-4 py-2 text-sm font-bold text-[#0b1f17]/60 shadow-sm transition hover:text-[#0b1f17]"
          >
            Início
          </Link>
          {principais.map((categoria) => {
            const ativa = categoria.id === slug;
            return (
              <Link
                key={categoria.id}
                href={`/categoria/${categoria.id}`}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${
                  ativa
                    ? "bg-[#07140e] text-amber-300 shadow-md"
                    : "border border-black/5 bg-white text-[#0b1f17]/65 shadow-sm hover:text-[#0b1f17]"
                }`}
              >
                {categoria.titulo}
              </Link>
            );
          })}
        </div>

        {subcategorias.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {subcategorias.map((sub) => (
              <Link
                key={sub.id}
                href={`/categoria/${sub.id}`}
                className="rounded-full border border-emerald-700/20 bg-emerald-600/5 px-4 py-2 text-sm font-bold text-emerald-800 transition hover:bg-emerald-600/10"
              >
                {sub.titulo}
              </Link>
            ))}
          </div>
        )}

        <div className="mb-6">
          <Suspense fallback={null}>
            <FiltrosProdutos />
          </Suspense>
        </div>

        {resultado.itens.length > 0 ? (
          <>
            <GradeAnimada key={chaveAnimacao} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {resultado.itens.map((produto) => (
                <CartaoProduto key={produto.id} produto={produto} percentualSinal={configuracoes.percentualSinal} />
              ))}
            </GradeAnimada>
            <Suspense fallback={null}>
              <Paginacao paginaAtual={resultado.pagina} totalPaginas={resultado.totalPaginas} />
            </Suspense>
          </>
        ) : (
          <div className="grid place-items-center rounded-[2rem] border border-dashed border-black/10 bg-white px-6 py-16 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-[#f1efe8] text-[#0b1f17]/40">
              <SearchX size={26} />
            </span>
            <h2 className="mt-4 text-xl font-black text-[#0b1f17]">Nenhum produto encontrado</h2>
            <p className="mt-1.5 max-w-md text-sm leading-6 text-[#0b1f17]/55">
              Não há produtos nesta categoria com os filtros aplicados. Tenta limpar os filtros ou explora o catálogo fotográfico.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Link href={`/categoria/${slug}`} className="rounded-full bg-[#07140e] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0e2b1f]">
                Limpar filtros
              </Link>
              <Link href="/catalogo" className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-bold text-[#0b1f17] transition hover:border-emerald-700/30">
                Explorar catálogo
              </Link>
            </div>
          </div>
        )}
      </div>
      <Rodape />
    </main>
  );
}

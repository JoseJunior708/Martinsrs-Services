import Link from "next/link";
import Image from "next/image";
import { Search, ArrowUpRight, Sparkles } from "lucide-react";
import BarraNavegacao from "@/componentes/BarraNavegacaoContainer";
import CartaoProduto from "@/componentes/CartaoProduto";
import FiltrosProdutos from "@/componentes/FiltrosProdutos";
import Paginacao from "@/componentes/Paginacao";
import GradeAnimada from "@/componentes/GradeAnimada";
import Rodape from "@/componentes/Rodape";
import CampoBusca from "@/componentes/CampoBusca";
import { buscarCategoriasPrincipais, buscarProdutosPorNome, buscarConfiguracoes } from "@/lib/dados";
import { categoriaPorTermo } from "@/lib/catalogo-demo";
import { capaParaCategoria, iconeParaCategoria } from "@/lib/visual";
import { Suspense } from "react";

const SUGESTOES = ["Sapatilhas", "Carro", "Telemóvel", "Tintas", "Cômoda", "Roupa", "Frigorífico", "Laptop"];

export default async function PaginaBusca({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; precoMin?: string; precoMax?: string; ordenar?: string; pagina?: string }>;
}) {
  const { q, precoMin, precoMax, ordenar, pagina } = await searchParams;
  const termo = (q ?? "").trim();

  const [resultado, configuracoes, categorias] = await Promise.all([
    termo
      ? buscarProdutosPorNome(termo, {
          precoMin: precoMin ? Number(precoMin) : undefined,
          precoMax: precoMax ? Number(precoMax) : undefined,
          ordenar: ordenar as any,
          pagina: pagina ? Number(pagina) : 1,
        })
      : Promise.resolve({ itens: [], total: 0, pagina: 1, totalPaginas: 1 }),
    buscarConfiguracoes(),
    buscarCategoriasPrincipais(),
  ]);

  const categoriaSugeridaId = termo ? categoriaPorTermo(termo) : null;
  const categoriaSugerida = categoriaSugeridaId ? categorias.find((categoria) => categoria.id === categoriaSugeridaId) : null;
  const termoNormalizado = termo.toLocaleLowerCase("pt-MZ");
  const chaveAnimacao = `${termo}-${pagina ?? 1}-${ordenar ?? ""}-${precoMin ?? ""}-${precoMax ?? ""}`;

  return (
    <main className="min-h-screen bg-[#f6f5f1]">
      <BarraNavegacao />

      <section className="relative overflow-hidden bg-[#04110b] text-white">
        <div className="pointer-events-none absolute inset-0 fundo-gradiente-animado opacity-90" />
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8 lg:py-16">
          <p className="text-[11px] font-black uppercase tracking-[0.26em] text-emerald-300">Pesquisa</p>
          <h1 className="mx-auto mt-2 max-w-3xl text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            {termo ? (
              <>Resultados para <span className="text-amber-300">“{termo}”</span></>
            ) : (
              <>O que procuras <span className="text-amber-300">hoje?</span></>
            )}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/60">
            Pesquisa por nome, departamento ou sinónimos — sapatilhas, ténis, carro, viatura, celular, telemóvel e muito mais.
          </p>
          <div className="mt-7">
            <CampoBusca termoInicial={termo} />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white/40">
              <Sparkles size={12} className="text-amber-300" />
              Populares
            </span>
            {SUGESTOES.map((sugestao) => (
              <Link
                key={sugestao}
                href={`/busca?q=${encodeURIComponent(sugestao)}`}
                className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                  termoNormalizado === sugestao.toLocaleLowerCase("pt-MZ")
                    ? "border-amber-300 bg-amber-300 text-[#07140e]"
                    : "border-white/15 bg-white/[0.06] text-white/75 hover:border-amber-300/50 hover:bg-white/10"
                }`}
              >
                {sugestao}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
        {termo ? (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#0b1f17]/60">
                <span className="font-black text-[#0b1f17]">{resultado.total}</span>{" "}
                {resultado.total === 1 ? "produto encontrado" : "produtos encontrados"}
                {resultado.totalPaginas > 1 ? ` · página ${resultado.pagina} de ${resultado.totalPaginas}` : ""}
              </p>
              {categoriaSugerida && (
                <Link
                  href={`/categoria/${categoriaSugerida.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#07140e] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0e2b1f]"
                >
                  Ver departamento {categoriaSugerida.titulo}
                  <ArrowUpRight size={13} className="text-amber-300" />
                </Link>
              )}
            </div>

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
                  <Search size={26} />
                </span>
                <h2 className="mt-4 text-xl font-black text-[#0b1f17]">Sem resultados para “{termo}”</h2>
                <p className="mt-1.5 max-w-md text-sm leading-6 text-[#0b1f17]/55">
                  Tenta outra palavra, verifica a escrita ou explora os departamentos abaixo. Podes também falar connosco pelo WhatsApp.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {SUGESTOES.map((sugestao) => (
                    <Link key={sugestao} href={`/busca?q=${encodeURIComponent(sugestao)}`} className="rounded-full bg-[#f6f5f1] px-4 py-2 text-xs font-bold text-[#0b1f17]/70 transition hover:bg-[#ece9e0] hover:text-[#0b1f17]">
                      {sugestao}
                    </Link>
                  ))}
                </div>
                <Link href="/catalogo" className="mt-6 rounded-full bg-[#07140e] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0e2b1f]">
                  Abrir catálogo fotográfico
                </Link>
              </div>
            )}
          </>
        ) : (
          <section>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-[#0b1f17]">Explorar departamentos</h2>
                <p className="mt-1 text-sm text-[#0b1f17]/55">Escolhe uma área para começar.</p>
              </div>
              <Link href="/catalogo" className="hidden text-sm font-bold text-emerald-700 hover:underline sm:inline">
                Ver catálogo fotográfico
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {categorias.map((categoria) => {
                const Icone = iconeParaCategoria(categoria.id);
                return (
                  <Link
                    key={categoria.id}
                    href={`/categoria/${categoria.id}`}
                    className="group relative flex h-36 items-end overflow-hidden rounded-[1.5rem] bg-[#07140e] p-4 text-white shadow-sm transition hover:shadow-xl"
                  >
                    <Image
                      src={categoria.imagem ?? capaParaCategoria(categoria.id)}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 92vw, 31vw"
                      className="object-cover opacity-60 transition duration-700 group-hover:scale-110 group-hover:opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#04110b] via-[#04110b]/40 to-transparent" />
                    <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-xl bg-amber-300 text-[#07140e]">
                      <Icone size={16} />
                    </span>
                    <span className="relative flex w-full items-center justify-between text-base font-black">
                      {categoria.titulo}
                      <ArrowUpRight size={17} className="text-amber-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
      <Rodape />
    </main>
  );
}

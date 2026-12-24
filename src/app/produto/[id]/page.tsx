import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, ChevronRight, Home as HomeIcon, MessageCircle, ShieldCheck, Truck, Wallet } from "lucide-react";
import BarraNavegacao from "@/componentes/BarraNavegacaoContainer";
import BotaoFavoritar from "@/componentes/BotaoFavoritar";
import BotaoAdicionarCarrinho from "@/componentes/BotaoAdicionarCarrinho";
import CartaoProduto from "@/componentes/CartaoProduto";
import GradeAnimada from "@/componentes/GradeAnimada";
import Rodape from "@/componentes/Rodape";
import { buscarCategorias, buscarProdutoPorId, buscarProdutosPorCategoria, buscarConfiguracoes } from "@/lib/dados";
import { iconeParaCategoria, nomeParaCategoria } from "@/lib/visual";
import { formatarMoeda } from "@/lib/config";
import { NUMERO_WHATSAPP } from "@/lib/config";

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
  const [produto, configuracoes, categorias] = await Promise.all([
    buscarProdutoPorId(id),
    buscarConfiguracoes(),
    buscarCategorias(),
  ]);
  if (!produto) notFound();

  const categoriaId = produto.categoriaId ?? "";
  const categoria = categorias.find((item) => item.id === categoriaId);
  const nomeCategoria = categoria?.titulo ?? nomeParaCategoria(categoriaId);
  const Icone = iconeParaCategoria(categoriaId);
  const valorSinal = Math.round(produto.preco * configuracoes.percentualSinal);
  const percentagem = Math.round(configuracoes.percentualSinal * 100);

  let relacionados: Awaited<ReturnType<typeof buscarProdutosPorCategoria>>["itens"] = [];
  if (categoriaId) {
    try {
      const resultado = await buscarProdutosPorCategoria(categoriaId, { pagina: 1 });
      relacionados = resultado.itens.filter((item) => item.id !== produto.id).slice(0, 4);
    } catch {
      relacionados = [];
    }
  }

  return (
    <main className="min-h-screen bg-[#f6f5f1]">
      <BarraNavegacao />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav aria-label="Caminho do produto" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#0b1f17]/50">
          <Link href="/" className="inline-flex items-center gap-1.5 transition hover:text-[#0b1f17]">
            <HomeIcon size={13} />
            Início
          </Link>
          <ChevronRight size={13} className="text-[#0b1f17]/25" />
          {categoriaId ? (
            <>
              <Link href={`/categoria/${categoriaId}`} className="transition hover:text-[#0b1f17]">
                {nomeCategoria}
              </Link>
              <ChevronRight size={13} className="text-[#0b1f17]/25" />
            </>
          ) : null}
          <span className="text-[#0b1f17]/75">{produto.nome}</span>
        </nav>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-sm">
              {produto.imagemPrincipal && (
                <Image
                  src={produto.imagemPrincipal}
                  alt={produto.nome}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-700 hover:scale-[1.04]"
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04110b]/25 via-transparent to-transparent" />
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                {produto.selo && (
                  <span className="rounded-full bg-amber-300 px-3 py-1.5 text-[11px] font-black uppercase tracking-wider text-[#07140e] shadow-md">
                    {produto.selo}
                  </span>
                )}
                {produto.destaque && (
                  <span className="rounded-full bg-[#07140e]/85 px-3 py-1.5 text-[11px] font-black uppercase tracking-wider text-emerald-300 backdrop-blur">
                    Destaque
                  </span>
                )}
              </div>
              {!produto.emEstoque && (
                <span className="absolute right-4 top-4 rounded-full bg-rose-600 px-3 py-1.5 text-[11px] font-black uppercase tracking-wider text-white shadow-md">
                  Esgotado
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <Link
                href={categoriaId ? `/categoria/${categoriaId}` : "/catalogo"}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/15 bg-emerald-600/[0.07] px-3.5 py-1.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-600/10"
              >
                <Icone size={13} />
                {nomeCategoria}
              </Link>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-[#0b1f17] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                {produto.nome}
              </h1>
              {produto.descricao && (
                <p className="mt-3 max-w-xl text-[15px] leading-7 text-[#0b1f17]/60">{produto.descricao}</p>
              )}
            </div>

            <div className="rounded-[1.75rem] border border-black/5 bg-white p-6 shadow-sm">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#0b1f17]/40">Preço</p>
              <p className="mt-1 text-4xl font-black tracking-tight text-[#07140e]">{formatarMoeda(produto.preco)}</p>

              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-700/15 bg-emerald-600/[0.06] px-4 py-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-700 text-white">
                  <Wallet size={16} />
                </span>
                <div>
                  <p className="text-sm font-black text-[#0b1f17]">
                    Sinal de {formatarMoeda(valorSinal)} ({percentagem}%)
                  </p>
                  <p className="mt-0.5 text-xs leading-5 text-[#0b1f17]/55">
                    Reservas o teu produto com o sinal e pagas o restante no levantamento. Os produtos vêm da África do Sul; combinamos tudo pelo WhatsApp.
                  </p>
                </div>
              </div>

              {!produto.emEstoque && (
                <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                  Este produto está temporariamente esgotado. Fala connosco para saber quando volta.
                </p>
              )}

              <div className="mt-5 flex items-center gap-3">
                <div className="flex-1">
                  <BotaoAdicionarCarrinho produto={produto} />
                </div>
                <BotaoFavoritar produtoId={produto.id} />
              </div>
            </div>

            {produto.detalhes && produto.detalhes.length > 0 && (
              <div className="rounded-[1.75rem] border border-black/5 bg-white p-6 shadow-sm">
                <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#0b1f17]/40">Detalhes do produto</p>
                <ul className="mt-3 grid gap-2.5">
                  {produto.detalhes.map((detalhe) => (
                    <li key={detalhe} className="flex items-start gap-2.5 text-sm leading-6 text-[#0b1f17]/70">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-600/10 text-emerald-700">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {detalhe}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { Icone: Truck, titulo: "Levantamento", texto: "Na Junta ou combinado no WhatsApp" },
                { Icone: ShieldCheck, titulo: "Compra segura", texto: "Sinal e confirmação" },
                { Icone: MessageCircle, titulo: "Apoio", texto: "Resposta no WhatsApp" },
              ].map(({ Icone: IconeItem, titulo, texto }) => (
                <div key={titulo} className="flex items-start gap-3 rounded-2xl border border-black/5 bg-white px-4 py-3.5 shadow-sm">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#f6f5f1] text-emerald-700">
                    <IconeItem size={16} />
                  </span>
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-[#0b1f17]">{titulo}</p>
                    <p className="mt-0.5 text-xs leading-5 text-[#0b1f17]/55">{texto}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-amber-300/70 bg-amber-50 px-4 py-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-300 text-[#07140e]">
                <Truck size={16} />
              </span>
              <div>
                <p className="text-sm font-black text-[#0b1f17]">Importado da África do Sul</p>
                <p className="mt-0.5 text-xs leading-5 text-[#0b1f17]/60">
                  Os produtos chegam da África do Sul. Podes levantar na Junta ou combinar o levantamento e a entrega pelo WhatsApp.
                </p>
              </div>
            </div>

            <a
              href={`https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(`Olá, Martinrs Services! Tenho interesse no produto: ${produto.nome}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-bold text-[#0b1f17] transition hover:border-emerald-700/30 hover:text-emerald-800"
            >
              <MessageCircle size={16} className="text-emerald-700" />
              Tens dúvidas? Fala connosco no WhatsApp
            </a>
          </div>
        </div>

        {relacionados.length > 0 && (
          <section className="mt-16">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.22em] text-emerald-700">Também podes gostar</p>
                <h2 className="mt-1 text-2xl font-black tracking-tight text-[#0b1f17]">Mais de {nomeCategoria}</h2>
              </div>
              {categoriaId && (
                <Link href={`/categoria/${categoriaId}`} className="shrink-0 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-bold text-[#0b1f17] transition hover:border-emerald-700/30">
                  Ver todos
                </Link>
              )}
            </div>
            <GradeAnimada className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relacionados.map((item) => (
                <CartaoProduto key={item.id} produto={item} percentualSinal={configuracoes.percentualSinal} />
              ))}
            </GradeAnimada>
          </section>
        )}
      </div>
      <Rodape />
    </main>
  );
}

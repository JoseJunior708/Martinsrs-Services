"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState, FormEvent, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Loader2,
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  Store,
  User,
  X,
} from "lucide-react";
import { usarCarrinho } from "@/contexto/ContextoCarrinho";
import MenuCarrinho from "./MenuCarrinho";
import { criarClienteNavegador } from "@/lib/supabase/client";
import { Categoria, Produto } from "@/tipos";
import { formatarMoeda, NUMERO_WHATSAPP } from "@/lib/config";
import { categoriaPorTermo } from "@/lib/catalogo-demo";
import { iconeParaCategoria, nomeParaCategoria } from "@/lib/visual";

const ANUNCIOS = [
  "Produtos importados da África do Sul",
  "Levantamento na Junta ou combinado no WhatsApp",
  "Pagamento por M-Pesa ou e-Mola",
  "Encomendas simples pelo WhatsApp",
  "Novidades todas as semanas",
];

const normalizar = (texto: string) =>
  texto
    .toLocaleLowerCase("pt-MZ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export default function BarraNavegacao({
  categorias,
  percentualSinal,
  promocoesAtivas,
  produtosSugestoes,
}: {
  categorias: Categoria[];
  percentualSinal: number;
  promocoesAtivas: boolean;
  produtosSugestoes: Produto[];
}) {
  const { quantidadeTotal } = usarCarrinho();
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const [buscaMovelAberta, setBuscaMovelAberta] = useState(false);
  const [campoFocado, setCampoFocado] = useState(false);
  const [termoBusca, setTermoBusca] = useState("");
  const [logado, setLogado] = useState(false);
  const [oculta, setOculta] = useState(false);
  const [aNavegar, iniciarNavegacao] = useTransition();
  const ultimoScroll = useRef(0);
  const inputMovelRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const caminho = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (atual) => {
    const diferenca = atual - ultimoScroll.current;
    if (Math.abs(diferenca) < 8) return;
    if (atual > 140 && diferenca > 0) setOculta(true);
    else if (diferenca < 0) setOculta(false);
    ultimoScroll.current = atual;
  });

  useEffect(() => {
    const supabase = criarClienteNavegador();
    supabase.auth.getUser().then(({ data }) => setLogado(!!data.user));
  }, []);

  useEffect(() => {
    setMenuAberto(false);
    setBuscaMovelAberta(false);
    setCampoFocado(false);
    setTermoBusca("");
  }, [caminho]);

  useEffect(() => {
    if (menuAberto || buscaMovelAberta) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuAberto, buscaMovelAberta]);

  useEffect(() => {
    if (buscaMovelAberta) inputMovelRef.current?.focus();
  }, [buscaMovelAberta]);

  const termoAdiado = useDeferredValue(termoBusca);
  const termoLimpo = termoAdiado.trim();

  const sugestoes = useMemo(() => {
    if (termoLimpo.length < 2) return [];
    const palavras = normalizar(termoLimpo).split(/\s+/).filter(Boolean);
    const categoriaTermo = categoriaPorTermo(termoLimpo);
    const encontrados = produtosSugestoes.filter((produto) => {
      if (categoriaTermo && produto.categoriaId === categoriaTermo) return true;
      const conteudo = normalizar(`${produto.nome} ${produto.descricao ?? ""} ${nomeParaCategoria(produto.categoriaId)}`);
      return palavras.some((palavra) => conteudo.includes(palavra));
    });
    return encontrados.slice(0, 5);
  }, [termoLimpo, produtosSugestoes]);

  const categoriaSugerida = useMemo(() => {
    if (termoLimpo.length < 2) return null;
    const id = categoriaPorTermo(termoLimpo);
    if (!id) return null;
    return categorias.find((categoria) => categoria.id === id) ?? null;
  }, [termoLimpo, categorias]);

  const mostrarPainelSugestoes = campoFocado && termoLimpo.length >= 2;

  const aoBuscar = (evento: FormEvent) => {
    evento.preventDefault();
    const termo = termoBusca.trim();
    if (!termo) return;
    setCampoFocado(false);
    setBuscaMovelAberta(false);
    iniciarNavegacao(() => router.push(`/busca?q=${encodeURIComponent(termo)}`));
  };

  const cabecalhoVisivel = !oculta || menuAberto || carrinhoAberto || campoFocado;

  return (
    <>
      <div className="relative overflow-hidden border-b border-white/5 bg-[#04110b] py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-100/80">
        <div className="marquee-track">
          {[0, 1].map((grupo) => (
            <div key={grupo} className="flex shrink-0 items-center">
              {ANUNCIOS.map((anuncio) => (
                <span key={`${grupo}-${anuncio}`} className="flex items-center gap-3 px-5">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                  {anuncio}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <motion.header
        animate={{ y: cabecalhoVisivel ? 0 : "-105%" }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
        className="sticky top-0 z-50 border-b border-black/5 bg-[#f9f8f4]/90 backdrop-blur-xl"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[70px] items-center justify-between gap-3">
            <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Martinrs Services — início">
              <motion.span
                whileHover={{ rotate: -8, scale: 1.06 }}
                transition={{ type: "spring", stiffness: 320, damping: 14 }}
                className="grid h-10 w-10 place-items-center rounded-2xl bg-[#07140e] text-amber-300 shadow-md shadow-emerald-950/20"
              >
                <Store size={19} strokeWidth={2.3} />
              </motion.span>
              <span className="flex flex-col leading-none">
                <span className="text-[1.3rem] font-black tracking-tight text-[#0b1f17]">
                  Martinrs <span className="font-bold text-emerald-700">Services</span>
                </span>
                <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.24em] text-[#0b1f17]/45 sm:block">
                  Tudo num só lugar
                </span>
              </span>
            </Link>

            <form onSubmit={aoBuscar} className="relative hidden flex-1 justify-center md:flex">
              <div className="relative w-64 transition-[width] duration-500 ease-out focus-within:w-[26rem]">
                <div className="relative flex items-center">
                  <Search size={16} className="pointer-events-none absolute left-4 text-[#0b1f17]/40" />
                  <input
                    type="text"
                    value={termoBusca}
                    onChange={(evento) => setTermoBusca(evento.target.value)}
                    onFocus={() => setCampoFocado(true)}
                    onBlur={() => window.setTimeout(() => setCampoFocado(false), 150)}
                    placeholder="Procurar sapatilhas, carros, tintas…"
                    aria-label="Pesquisar produtos"
                    className="h-11 w-full rounded-full border border-black/5 bg-[#ece9e0] pl-10 pr-12 text-sm font-medium text-[#0b1f17] outline-none transition placeholder:text-[#0b1f17]/40 focus:border-emerald-600/40 focus:bg-white focus:shadow-lg focus:shadow-emerald-900/5"
                  />
                  <button
                    type="submit"
                    aria-label="Buscar"
                    className="absolute right-1.5 grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-[#07140e] text-amber-300 transition hover:bg-[#0e2b1f]"
                  >
                    {aNavegar ? <Loader2 size={14} className="animate-spin" /> : <ArrowRight size={15} />}
                  </button>
                </div>

                <AnimatePresence>
                  {mostrarPainelSugestoes && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-black/5 bg-white shadow-2xl shadow-emerald-950/10"
                    >
                      {sugestoes.length > 0 && (
                        <div className="p-2">
                          {sugestoes.map((produto) => (
                            <Link
                              key={produto.id}
                              href={`/produto/${produto.id}`}
                              className="flex items-center gap-3 rounded-xl px-2.5 py-2 transition hover:bg-[#f6f5f1]"
                            >
                              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-[#ece9e0]">
                                <Image src={produto.imagemPrincipal} alt={produto.nome} fill sizes="44px" className="object-cover" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-bold text-[#0b1f17]">{produto.nome}</span>
                                <span className="block text-[11px] font-medium uppercase tracking-wider text-[#0b1f17]/45">
                                  {nomeParaCategoria(produto.categoriaId)}
                                </span>
                              </span>
                              <span className="shrink-0 text-xs font-extrabold text-emerald-700">{formatarMoeda(produto.preco)}</span>
                            </Link>
                          ))}
                        </div>
                      )}

                      {sugestoes.length === 0 && !categoriaSugerida && (
                        <p className="px-4 py-5 text-sm text-[#0b1f17]/50">
                          Sem sugestões diretas. Pressiona Enter para procurar.
                        </p>
                      )}

                      {categoriaSugerida && sugestoes.length === 0 && (
                        <Link
                          href={`/categoria/${categoriaSugerida.id}`}
                          className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-[#f6f5f1]"
                        >
                          <span className="text-sm font-bold text-[#0b1f17]">Explorar {categoriaSugerida.titulo}</span>
                          <ArrowUpRight size={16} className="text-emerald-700" />
                        </Link>
                      )}

                      <button
                        type="submit"
                        className="flex w-full cursor-pointer items-center justify-between bg-[#f6f5f1] px-4 py-3 text-left text-xs font-bold text-[#0b1f17] transition hover:bg-[#ece9e0]"
                      >
                        Ver todos os resultados para “{termoBusca.trim()}”
                        <ArrowRight size={14} className="text-emerald-700" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setBuscaMovelAberta((valor) => !valor)}
                aria-label="Abrir pesquisa"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-[#0b1f17]/70 transition hover:bg-[#ece9e0] md:hidden"
              >
                {buscaMovelAberta ? <X size={19} /> : <Search size={19} />}
              </button>

              <Link
                href={logado ? "/conta" : "/conta/entrar"}
                aria-label="Minha conta"
                className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-[#0b1f17]/75 transition hover:bg-[#ece9e0] sm:flex"
              >
                <User size={18} />
                <span className="hidden xl:inline">{logado ? "Minha conta" : "Entrar"}</span>
              </Link>

              <button
                type="button"
                onClick={() => setCarrinhoAberto(true)}
                aria-label="Abrir pedido"
                className="relative flex cursor-pointer items-center gap-2 rounded-full bg-[#07140e] px-3.5 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-950/15 transition hover:bg-[#0e2b1f]"
              >
                <ShoppingBag size={17} className="text-amber-300" />
                <span className="hidden lg:inline">Pedido</span>
                <AnimatePresence>
                  {quantidadeTotal > 0 && (
                    <motion.span
                      key={quantidadeTotal}
                      initial={{ scale: 0.3, y: -5, opacity: 0 }}
                      animate={{ scale: 1, y: 0, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 18 }}
                      className="grid h-5 min-w-5 place-items-center rounded-full bg-amber-300 px-1 text-[11px] font-black text-[#07140e]"
                    >
                      {quantidadeTotal}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <motion.button
                type="button"
                onClick={() => setMenuAberto((valor) => !valor)}
                aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
                aria-expanded={menuAberto}
                whileTap={{ scale: 0.9 }}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-black/10 text-[#0b1f17] transition hover:bg-[#ece9e0] md:hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={menuAberto ? "fechar" : "abrir"}
                    initial={{ rotate: -70, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 70, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    {menuAberto ? <X size={19} /> : <Menu size={19} />}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>
          </div>

          <nav aria-label="Departamentos" className="hidden items-center gap-0.5 overflow-x-auto border-t border-black/5 py-1 md:flex">
            <Link
              href="/"
              className="shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-[#0b1f17]/70 transition hover:bg-[#ece9e0] hover:text-[#0b1f17]"
            >
              Início
            </Link>
            {categorias.map((categoria) => {
              const Icone = iconeParaCategoria(categoria.id);
              const ativa = caminho === `/categoria/${categoria.id}`;
              return (
                <Link
                  key={categoria.id}
                  href={`/categoria/${categoria.id}`}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
                    ativa
                      ? "bg-[#07140e] text-white"
                      : "text-[#0b1f17]/70 hover:bg-[#ece9e0] hover:text-[#0b1f17]"
                  }`}
                >
                  <Icone size={14} className={ativa ? "text-amber-300" : "text-emerald-700"} />
                  {categoria.titulo}
                </Link>
              );
            })}
            <Link
              href="/catalogo"
              className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full bg-amber-300/80 px-3.5 py-1.5 text-[13px] font-extrabold text-[#07140e] transition hover:bg-amber-300"
            >
              Catálogo fotográfico
              <ArrowUpRight size={14} />
            </Link>
          </nav>
        </div>

        <AnimatePresence>
          {buscaMovelAberta && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden border-t border-black/5 bg-[#f9f8f4] md:hidden"
            >
              <form onSubmit={aoBuscar} className="px-4 py-3">
                <div className="flex items-center gap-2 rounded-2xl border border-black/5 bg-white px-4 py-2 shadow-sm focus-within:border-emerald-600/40">
                  <Search size={17} className="text-[#0b1f17]/40" />
                  <input
                    ref={inputMovelRef}
                    type="text"
                    value={termoBusca}
                    onChange={(evento) => setTermoBusca(evento.target.value)}
                    placeholder="O que procuras hoje?"
                    aria-label="Pesquisar produtos"
                    className="h-9 flex-1 bg-transparent text-sm font-medium text-[#0b1f17] outline-none placeholder:text-[#0b1f17]/40"
                  />
                  <button type="submit" className="cursor-pointer rounded-full bg-[#07140e] px-4 py-1.5 text-xs font-bold text-amber-300">
                    {aNavegar ? "…" : "Buscar"}
                  </button>
                </div>
                {termoLimpo.length >= 2 && sugestoes.length > 0 && (
                  <div className="mt-2 overflow-hidden rounded-2xl border border-black/5 bg-white shadow-lg">
                    {sugestoes.slice(0, 4).map((produto) => (
                      <Link
                        key={produto.id}
                        href={`/produto/${produto.id}`}
                        onClick={() => setBuscaMovelAberta(false)}
                        className="flex items-center gap-3 border-b border-black/5 px-3 py-2.5 last:border-0"
                      >
                        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-[#ece9e0]">
                          <Image src={produto.imagemPrincipal} alt={produto.nome} fill sizes="40px" className="object-cover" />
                        </span>
                        <span className="min-w-0 flex-1 truncate text-sm font-bold text-[#0b1f17]">{produto.nome}</span>
                        <span className="text-xs font-extrabold text-emerald-700">{formatarMoeda(produto.preco)}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AnimatePresence>
        {menuAberto && (
          <>
            <motion.button
              type="button"
              aria-label="Fechar menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuAberto(false)}
              className="fixed inset-0 z-40 bg-black/45 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.82, y: -18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.86, y: -14 }}
              transition={{ type: "spring", stiffness: 360, damping: 26 }}
              style={{ transformOrigin: "top right" }}
              className="fixed inset-x-3 top-[86px] z-50 max-h-[calc(100dvh-110px)] overflow-y-auto rounded-[1.75rem] border border-white/10 bg-[#07140e] p-5 text-white shadow-2xl shadow-black/40 md:hidden"
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-300">Departamentos</p>
                <span className="text-[11px] font-semibold text-white/40">{categorias.length} áreas</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {categorias.map((categoria) => {
                  const Icone = iconeParaCategoria(categoria.id);
                  return (
                    <Link
                      key={categoria.id}
                      href={`/categoria/${categoria.id}`}
                      onClick={() => setMenuAberto(false)}
                      className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-3 text-sm font-semibold text-white/90 transition hover:border-amber-300/40 hover:bg-white/10"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-amber-300/15 text-amber-300">
                        <Icone size={15} />
                      </span>
                      <span className="leading-tight">{categoria.titulo}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/10 pt-4">
                <Link
                  href="/catalogo"
                  onClick={() => setMenuAberto(false)}
                  className="rounded-2xl bg-white/10 px-3 py-3 text-center text-sm font-bold text-white transition hover:bg-white/15"
                >
                  Catálogo completo
                </Link>
                <Link
                  href={logado ? "/conta" : "/conta/entrar"}
                  onClick={() => setMenuAberto(false)}
                  className="rounded-2xl bg-white/10 px-3 py-3 text-center text-sm font-bold text-white transition hover:bg-white/15"
                >
                  {logado ? "Minha conta" : "Entrar / Criar conta"}
                </Link>
              </div>

              <a
                href={`https://wa.me/${NUMERO_WHATSAPP}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuAberto(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-amber-300 px-3 py-3.5 text-sm font-extrabold text-[#07140e] transition hover:bg-amber-200"
              >
                <MessageCircle size={17} />
                Falar no WhatsApp
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <MenuCarrinho
        estaAberto={carrinhoAberto}
        aoFechar={() => setCarrinhoAberto(false)}
        percentualSinal={percentualSinal}
        promocoesAtivas={promocoesAtivas}
      />
    </>
  );
}

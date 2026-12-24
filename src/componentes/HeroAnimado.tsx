"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles, Truck } from "lucide-react";
import { Produto, Categoria } from "@/tipos";
import { formatarMoeda, NUMERO_WHATSAPP } from "@/lib/config";
import BotaoIma from "./BotaoIma";
import BotaoLigar from "./BotaoLigar";

type ProdutoFlutuante = {
  produto: Produto;
  indice: number;
  x: ReturnType<typeof useSpring>;
  y: ReturnType<typeof useSpring>;
  classe: string;
  rotacao: number;
  profundidade: number;
  ligado: boolean;
};

function CartaoFlutuante({ produto, indice, x, y, classe, rotacao, profundidade, ligado }: ProdutoFlutuante) {
  const desvioX = useTransform(x, (valor) => valor * profundidade);
  const desvioY = useTransform(y, (valor) => valor * profundidade);

  return (
    <motion.div style={{ x: desvioX, y: desvioY }} className={`absolute ${classe}`}>
      <motion.div
        style={{ rotate: rotacao }}
        animate={
          ligado
            ? { y: [0, -12, 0], rotate: [rotacao - 1.6, rotacao + 1.6, rotacao - 1.6] }
            : { y: 0, rotate: rotacao }
        }
        transition={
          ligado
            ? { duration: 4.4 + indice * 0.55, repeat: Infinity, ease: "easeInOut" }
            : { type: "spring", stiffness: 140, damping: 18 }
        }
        className="w-[138px] rounded-2xl border border-white/60 bg-white/95 p-2 text-[#0b1f17] shadow-2xl shadow-black/45 sm:w-[168px]"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#efede6]">
          <Image
            src={produto.imagemPrincipal}
            alt={produto.nome}
            fill
            sizes="170px"
            className="object-cover"
            priority={indice < 2}
          />
          {produto.selo && (
            <span className="absolute left-1.5 top-1.5 rounded-full bg-amber-300 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#07140e]">
              {produto.selo}
            </span>
          )}
        </div>
        <p className="mt-2 line-clamp-1 px-1 text-[11px] font-bold leading-tight">{produto.nome}</p>
        <p className="px-1 pb-1 text-xs font-black text-emerald-700">{formatarMoeda(produto.preco)}</p>
      </motion.div>
    </motion.div>
  );
}

const variantes = {
  escondido: { opacity: 0, y: 22 },
  visivel: { opacity: 1, y: 0 },
};

export default function HeroAnimado({
  produtos,
  categorias,
  totalProdutos,
}: {
  produtos: Produto[];
  categorias: Categoria[];
  totalProdutos: number;
}) {
  const [vitrineViva, setVitrineViva] = useState(true);
  const areaRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSuave = useSpring(x, { stiffness: 70, damping: 18, mass: 0.6 });
  const ySuave = useSpring(y, { stiffness: 70, damping: 18, mass: 0.6 });

  const aoMoverPonteiro = (evento: React.PointerEvent<HTMLDivElement>) => {
    const elemento = areaRef.current;
    if (!elemento) return;
    const caixa = elemento.getBoundingClientRect();
    const nx = (evento.clientX - (caixa.left + caixa.width / 2)) / (caixa.width / 2);
    const ny = (evento.clientY - (caixa.top + caixa.height / 2)) / (caixa.height / 2);
    x.set(Math.max(-1, Math.min(1, nx)) * 30);
    y.set(Math.max(-1, Math.min(1, ny)) * 24);
  };

  const aoSairPonteiro = () => {
    x.set(0);
    y.set(0);
  };

  const cartoes = produtos.slice(0, 4);
  const posicoes = [
    "left-0 top-4 z-20",
    "right-0 top-0 z-10",
    "left-1/2 top-[32%] z-30 -translate-x-1/2",
    "right-[6%] bottom-0 z-20",
  ];
  const rotacoes = [-6, 5, 2, -4];
  const profundidades = [26, 18, 34, 22];

  return (
    <section className="relative overflow-hidden bg-[#04110b] text-white">
      <div className="pointer-events-none absolute inset-0 fundo-gradiente-animado opacity-95" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[26rem] w-[26rem] rounded-full bg-emerald-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-[24rem] w-[24rem] rounded-full bg-amber-300/15 blur-[110px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-14 pt-12 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-8 lg:px-8 lg:pb-20 lg:pt-16">
        <div>
          <motion.span
            variants={variantes}
            initial="escondido"
            animate="visivel"
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-200 backdrop-blur"
          >
            <Sparkles size={13} className="text-amber-300" />
            A loja que tem de tudo
          </motion.span>

          <motion.h1
            variants={variantes}
            initial="escondido"
            animate="visivel"
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="mt-5 text-[2.55rem] font-black leading-[1.03] tracking-tight sm:text-6xl lg:text-[4rem]"
          >
            Tudo o que precisas,
            <br />
            <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-emerald-300 bg-clip-text text-transparent">
              num só lugar.
            </span>
          </motion.h1>

          <motion.p
            variants={variantes}
            initial="escondido"
            animate="visivel"
            transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
            className="mt-5 max-w-xl text-base leading-7 text-white/65 sm:text-lg"
          >
            Casa, moda, telemóveis, laptops, tintas, materiais de construção, viaturas e muito mais.
            Escolhe, adiciona ao pedido e confirma tudo pelo WhatsApp em poucos minutos.
          </motion.p>

          <motion.div
            variants={variantes}
            initial="escondido"
            animate="visivel"
            transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <BotaoIma>
              <Link
                href="#produtos"
                className="group inline-flex items-center gap-2 rounded-full bg-amber-300 px-7 py-4 text-sm font-extrabold text-[#07140e] shadow-lg shadow-amber-950/20 transition hover:bg-amber-200"
              >
                Explorar produtos
                <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </BotaoIma>
            <BotaoIma forca={0.24}>
              <a
                href={`https://wa.me/${NUMERO_WHATSAPP}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-4 text-sm font-bold text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10"
              >
                <MessageCircle size={17} className="text-emerald-300" />
                Falar no WhatsApp
              </a>
            </BotaoIma>
          </motion.div>

          <motion.div
            variants={variantes}
            initial="escondido"
            animate="visivel"
            transition={{ duration: 0.55, delay: 0.32, ease: "easeOut" }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <BotaoLigar ligado={vitrineViva} aoAlternar={() => setVitrineViva((valor) => !valor)} rotulo="Vitrine viva" />
            <span className="max-w-[240px] text-xs leading-relaxed text-white/45">
              Liga e desliga a animação dos produtos em destaque.
            </span>
          </motion.div>

          <motion.div
            variants={variantes}
            initial="escondido"
            animate="visivel"
            transition={{ duration: 0.55, delay: 0.4, ease: "easeOut" }}
            className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            <div>
              <p className="text-2xl font-black text-white">{categorias.length}</p>
              <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">Departamentos</p>
            </div>
            <div>
              <p className="text-2xl font-black text-white">{totalProdutos}+</p>
              <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">Produtos</p>
            </div>
            <div>
              <p className="text-2xl font-black text-white">24h</p>
              <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">Resposta rápida</p>
            </div>
          </motion.div>
        </div>

        <div
          ref={areaRef}
          onPointerMove={aoMoverPonteiro}
          onPointerLeave={aoSairPonteiro}
          className="relative mx-auto h-[420px] w-full max-w-[440px] sm:h-[500px] lg:h-[540px]"
        >
          <motion.div
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15 sm:h-[390px] sm:w-[390px]"
          />
          <div className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/20 blur-[80px]" />

          {cartoes.map((produto, indice) => (
            <CartaoFlutuante
              key={produto.id}
              produto={produto}
              indice={indice}
              x={xSuave}
              y={ySuave}
              classe={posicoes[indice]}
              rotacao={rotacoes[indice]}
              profundidade={profundidades[indice]}
              ligado={vitrineViva}
            />
          ))}

          <motion.div
            animate={vitrineViva ? { y: [0, -8, 0] } : { y: 0 }}
            transition={vitrineViva ? { duration: 3.4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
            className="absolute bottom-4 left-0 z-40 flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-md"
          >
            <Truck size={14} className="text-amber-300" />
            Levantamento na Junta ou no WhatsApp
          </motion.div>
          <motion.div
            animate={vitrineViva ? { y: [0, 8, 0] } : { y: 0 }}
            transition={vitrineViva ? { duration: 4.2, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
            className="absolute right-0 top-[46%] z-40 rounded-full border border-white/20 bg-emerald-400/90 px-4 py-2 text-xs font-extrabold text-[#04140c] shadow-lg backdrop-blur"
          >
            Preços em MT
          </motion.div>
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-white/10 py-3.5">
        <div className="marquee-track">
          {[0, 1].map((grupo) => (
            <div key={grupo} className="flex shrink-0 items-center">
              {categorias.map((categoria) => (
                <span
                  key={`${grupo}-${categoria.id}`}
                  className="flex items-center gap-3 px-6 text-xs font-black uppercase tracking-[0.24em] text-white/45"
                >
                  {categoria.titulo}
                  <span className="h-1 w-1 rounded-full bg-amber-300" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

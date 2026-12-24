"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { usarCarrinho } from "@/contexto/ContextoCarrinho";
import { usarFavoritos } from "@/contexto/ContextoFavoritos";
import { formatarMoeda } from "@/lib/config";
import { nomeParaCategoria } from "@/lib/visual";
import { Produto } from "@/tipos";
import BotaoProgresso from "./BotaoProgresso";
import CoracaoLiquido from "./CoracaoLiquido";

export default function CartaoProduto({
  produto,
  percentualSinal = 0.5,
}: {
  produto: Produto;
  percentualSinal?: number;
}) {
  const [comMouse, setComMouse] = useState(false);
  const { adicionarAoCarrinho } = usarCarrinho();
  const { estaFavorito, alternarFavorito } = usarFavoritos();
  const favorito = estaFavorito(produto.id);
  const valorSinal = produto.preco * percentualSinal;
  const imagem = comMouse && produto.imagemHover ? produto.imagemHover : produto.imagemPrincipal;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      onMouseEnter={() => setComMouse(true)}
      onMouseLeave={() => setComMouse(false)}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-black/5 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-emerald-950/10"
    >
      <Link href={`/produto/${produto.id}`} className="relative block aspect-[4/5] w-full overflow-hidden bg-[#efede6]" aria-label={produto.nome}>
        {comMouse && produto.videoUrl ? (
          <video src={produto.videoUrl} autoPlay muted loop playsInline className="h-full w-full object-cover" />
        ) : (
          <Image
            src={imagem}
            alt={produto.nome}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, (max-width: 1280px) 30vw, 23vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
          />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {!produto.emEstoque ? (
            <span className="rounded-full bg-rose-500 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-sm">Esgotado</span>
          ) : produto.selo ? (
            <span className="rounded-full bg-amber-300 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-[#07140e] shadow-sm">{produto.selo}</span>
          ) : null}
        </div>
      </Link>

      <div className="absolute right-3 top-3 z-10">
        <CoracaoLiquido
          ativo={favorito}
          aoClicar={() => alternarFavorito(produto.id)}
          tamanho={18}
          className="h-10 w-10 border border-black/5 bg-white/90 text-[#0b1f17]/55 shadow-md backdrop-blur transition hover:border-rose-200 hover:text-rose-500"
        />
      </div>

      <div className="flex flex-grow flex-col p-4 pt-3.5">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
          {nomeParaCategoria(produto.categoriaId)}
        </span>
        <Link href={`/produto/${produto.id}`} className="mt-1">
          <h3 className="line-clamp-2 text-[15px] font-bold leading-snug text-[#0b1f17] transition-colors group-hover:text-emerald-800">
            {produto.nome}
          </h3>
        </Link>

        <div className="mt-auto pt-3">
          <div className="flex items-end justify-between gap-2">
            <p className="text-xl font-black tracking-tight text-[#0b1f17]">{formatarMoeda(produto.preco)}</p>
            <p className="pb-0.5 text-right text-[10px] font-semibold leading-tight text-[#0b1f17]/45">
              Sinal {formatarMoeda(valorSinal)}
            </p>
          </div>

          <div className="mt-3">
            <BotaoProgresso
              aoConcluir={() => adicionarAoCarrinho(produto)}
              disabled={!produto.emEstoque}
              texto="Adicionar ao pedido"
              textoConcluido="Adicionado!"
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { usarCarrinho } from "@/contexto/ContextoCarrinho";
import { formatarMoeda } from "@/lib/config";
import { Produto } from "@/tipos";

export default function CartaoProduto({
  produto,
  percentualSinal = 0.5,
}: {
  produto: Produto;
  percentualSinal?: number;
}) {
  const [estaComMouse, setEstaComMouse] = useState(false);
  const { adicionarAoCarrinho } = usarCarrinho();
  const valorSinal = produto.preco * percentualSinal;

  return (
    <motion.div
      className="group flex flex-col bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
      onMouseEnter={() => setEstaComMouse(true)}
      onMouseLeave={() => setEstaComMouse(false)}
      whileHover={{ y: -5 }}
    >
      <Link href={`/produto/${produto.id}`} className="relative w-full h-64 bg-gray-100 overflow-hidden block">
        {estaComMouse && produto.videoUrl ? (
          <video src={produto.videoUrl} autoPlay muted loop playsInline className="object-cover w-full h-full transition-opacity duration-500" />
        ) : (
          <Image
            src={estaComMouse && produto.imagemHover ? produto.imagemHover : produto.imagemPrincipal}
            alt={produto.nome}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {!produto.emEstoque && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">Esgotado</div>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-grow">
        <span className="text-xs text-gray-500 uppercase font-semibold mb-1">{produto.categoriaId || "Geral"}</span>
        <Link href={`/produto/${produto.id}`}>
          <h3 className="text-lg font-bold text-gray-800 mb-2 leading-tight hover:text-blue-600 transition-colors">{produto.nome}</h3>
        </Link>

        <div className="mt-auto">
          <p className="text-xl font-extrabold text-blue-600">{formatarMoeda(produto.preco)}</p>
          <p className="text-xs text-gray-500 mb-4">Sinal necessário: {formatarMoeda(valorSinal)}</p>

          <motion.button
            whileTap={{ scale: 0.95 }}
            disabled={!produto.emEstoque}
            onClick={() => adicionarAoCarrinho(produto)}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-colors ${
              produto.emEstoque ? "bg-gray-900 text-white hover:bg-black" : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            <ShoppingBag size={18} />
            {produto.emEstoque ? "Adicionar ao Pedido" : "Indisponível"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

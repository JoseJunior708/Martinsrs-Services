"use client";

import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { usarCarrinho } from "@/contexto/ContextoCarrinho";
import { Produto } from "@/tipos";

export default function BotaoAdicionarCarrinho({ produto }: { produto: Produto }) {
  const { adicionarAoCarrinho } = usarCarrinho();
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      disabled={!produto.emEstoque}
      onClick={() => adicionarAoCarrinho(produto)}
      className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-sm transition-colors ${
        produto.emEstoque ? "bg-gray-900 text-white hover:bg-black" : "bg-gray-300 text-gray-500 cursor-not-allowed"
      }`}
    >
      <ShoppingBag size={18} />
      {produto.emEstoque ? "Adicionar ao Pedido" : "Indisponível"}
    </motion.button>
  );
}

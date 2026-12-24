"use client";

import { usarCarrinho } from "@/contexto/ContextoCarrinho";
import { Produto } from "@/tipos";
import BotaoProgresso from "./BotaoProgresso";

export default function BotaoAdicionarCarrinho({ produto }: { produto: Produto }) {
  const { adicionarAoCarrinho } = usarCarrinho();
  return (
    <BotaoProgresso
      aoConcluir={() => adicionarAoCarrinho(produto)}
      disabled={!produto.emEstoque}
      texto="Adicionar ao meu pedido"
      textoConcluido="Já está no pedido!"
      className="h-14 rounded-2xl text-base shadow-lg shadow-emerald-950/15"
    />
  );
}

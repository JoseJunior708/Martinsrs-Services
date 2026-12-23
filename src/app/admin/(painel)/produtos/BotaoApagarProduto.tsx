"use client";
import { Trash2 } from "lucide-react";
import { useTransition } from "react";
import { apagarProduto } from "./acoes";

export default function BotaoApagarProduto({ id }: { id: string }) {
  const [estaApagando, iniciarTransicao] = useTransition();
  const aoClicar = () => {
    if (!confirm("Apagar este produto? Isto não pode ser desfeito.")) return;
    iniciarTransicao(() => apagarProduto(id));
  };
  return (
    <button onClick={aoClicar} disabled={estaApagando} className="p-2 hover:bg-red-50 rounded-lg text-red-500 disabled:opacity-50" aria-label="Apagar">
      <Trash2 size={16} />
    </button>
  );
}

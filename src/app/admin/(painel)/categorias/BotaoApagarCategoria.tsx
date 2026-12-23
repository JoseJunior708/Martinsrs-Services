"use client";
import { Trash2 } from "lucide-react";
import { useTransition } from "react";
import { apagarCategoria } from "./acoes";

export default function BotaoApagarCategoria({ id }: { id: string }) {
  const [apagando, iniciarTransicao] = useTransition();
  return (
    <button
      disabled={apagando}
      onClick={() => {
        if (!confirm("Apagar esta categoria? Os produtos dela ficam sem categoria.")) return;
        iniciarTransicao(() => apagarCategoria(id));
      }}
      className="p-2 hover:bg-red-50 rounded-lg text-red-500 disabled:opacity-50"
      aria-label="Apagar categoria"
    >
      <Trash2 size={16} />
    </button>
  );
}

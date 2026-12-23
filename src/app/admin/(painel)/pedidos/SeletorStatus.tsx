"use client";
import { useTransition } from "react";
import { atualizarStatusPedido } from "./acoes";

const OPCOES = ["pendente", "confirmado", "entregue", "cancelado"];

export default function SeletorStatus({ id, statusAtual }: { id: string; statusAtual: string }) {
  const [, iniciarTransicao] = useTransition();
  return (
    <select
      defaultValue={statusAtual}
      onChange={(e) => iniciarTransicao(() => atualizarStatusPedido(id, e.target.value))}
      className="text-xs font-bold px-2 py-1 rounded-md border border-gray-200 bg-white"
    >
      {OPCOES.map((op) => <option key={op} value={op}>{op}</option>)}
    </select>
  );
}

"use client";
import { useTransition } from "react";
import { alternarCupom } from "./acoes";

export default function BotaoAlternar({ codigo, ativo }: { codigo: string; ativo: boolean }) {
  const [, iniciarTransicao] = useTransition();
  return (
    <button
      onClick={() => iniciarTransicao(() => alternarCupom(codigo, !ativo))}
      className={`text-xs font-bold px-3 py-1 rounded-md ${ativo ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}
    >
      {ativo ? "Ativo" : "Inativo"}
    </button>
  );
}

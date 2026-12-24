"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, ShoppingBag } from "lucide-react";

type Estado = "inativo" | "progresso" | "concluido";

export default function BotaoProgresso({
  aoConcluir,
  texto = "Adicionar ao pedido",
  textoConcluido = "Adicionado!",
  disabled = false,
  className = "",
}: {
  aoConcluir: () => void;
  texto?: string;
  textoConcluido?: string;
  disabled?: boolean;
  className?: string;
}) {
  const [estado, setEstado] = useState<Estado>("inativo");
  const [progresso, setProgresso] = useState(0);
  const rafRef = useRef<number | null>(null);
  const temporizadorRef = useRef<number | null>(null);
  const concluirRef = useRef(aoConcluir);
  concluirRef.current = aoConcluir;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (temporizadorRef.current) window.clearTimeout(temporizadorRef.current);
    };
  }, []);

  const iniciar = () => {
    if (disabled || estado !== "inativo") return;
    setEstado("progresso");
    setProgresso(0);
    const duracao = 800;
    const inicio = performance.now();
    const passo = (agora: number) => {
      const p = Math.min(1, (agora - inicio) / duracao);
      setProgresso(p);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(passo);
      } else {
        concluirRef.current();
        setEstado("concluido");
        temporizadorRef.current = window.setTimeout(() => {
          setEstado("inativo");
          setProgresso(0);
        }, 1300);
      }
    };
    rafRef.current = requestAnimationFrame(passo);
  };

  return (
    <button
      type="button"
      onClick={iniciar}
      disabled={disabled}
      aria-label={disabled ? "Produto indisponível" : texto}
      className={`relative flex h-11 w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl text-sm font-bold transition-colors duration-300 disabled:cursor-not-allowed disabled:bg-[#dcd8ce] disabled:text-[#8b8679] ${
        estado === "concluido" ? "bg-emerald-500 text-white" : "bg-[#07140e] text-white hover:bg-[#0e2b1f]"
      } ${className}`}
    >
      {estado === "progresso" && (
        <>
          <span className="absolute inset-0 bg-white/10" />
          <motion.span
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-300"
            style={{ width: `${progresso * 100}%` }}
          />
          <span className="relative z-10 flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-[#04140c]">
            A adicionar… {Math.round(progresso * 100)}%
          </span>
        </>
      )}

      {estado === "inativo" && (
        <span className="relative z-10 flex items-center gap-2">
          <ShoppingBag size={16} />
          {disabled ? "Indisponível" : texto}
        </span>
      )}

      {estado === "concluido" && (
        <motion.span
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 18 }}
          className="relative z-10 flex items-center gap-2"
        >
          <Check size={16} strokeWidth={3} />
          {textoConcluido}
        </motion.span>
      )}
    </button>
  );
}

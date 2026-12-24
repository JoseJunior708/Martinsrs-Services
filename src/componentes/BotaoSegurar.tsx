"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Hand } from "lucide-react";

export default function BotaoSegurar({
  aoConfirmar,
  texto = "Mantém premido para confirmar",
  textoAguarde = "Continua a segurar…",
  textoConcluido = "Pedido confirmado!",
  duracao = 1400,
  disabled = false,
  className = "",
}: {
  aoConfirmar: () => void;
  texto?: string;
  textoAguarde?: string;
  textoConcluido?: string;
  duracao?: number;
  disabled?: boolean;
  className?: string;
}) {
  const [progresso, setProgresso] = useState(0);
  const [aSegurar, setASegurar] = useState(false);
  const [concluido, setConcluido] = useState(false);
  const rafRef = useRef<number | null>(null);
  const inicioRef = useRef(0);
  const concluidoRef = useRef(false);
  const temporizadorRef = useRef<number | null>(null);
  const acaoRef = useRef(aoConfirmar);
  acaoRef.current = aoConfirmar;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (temporizadorRef.current) window.clearTimeout(temporizadorRef.current);
    };
  }, []);

  const cancelarRaf = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
  };

  const iniciar = (evento: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled || concluidoRef.current) return;
    evento.currentTarget.setPointerCapture?.(evento.pointerId);
    concluidoRef.current = false;
    setASegurar(true);
    inicioRef.current = performance.now();
    const passo = (agora: number) => {
      const p = Math.min(1, (agora - inicioRef.current) / duracao);
      setProgresso(p);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(passo);
      } else {
        concluidoRef.current = true;
        cancelarRaf();
        setASegurar(false);
        setProgresso(1);
        setConcluido(true);
        acaoRef.current();
        temporizadorRef.current = window.setTimeout(() => {
          setConcluido(false);
          setProgresso(0);
          concluidoRef.current = false;
        }, 1100);
      }
    };
    rafRef.current = requestAnimationFrame(passo);
  };

  const soltar = () => {
    if (concluidoRef.current) return;
    cancelarRaf();
    setASegurar(false);
    setProgresso(0);
  };

  return (
    <button
      type="button"
      onPointerDown={iniciar}
      onPointerUp={soltar}
      onPointerCancel={soltar}
      onPointerLeave={soltar}
      onContextMenu={(evento) => evento.preventDefault()}
      disabled={disabled}
      className={`relative w-full touch-none select-none overflow-hidden rounded-2xl bg-[#07140e] px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-emerald-950/20 transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
        concluido ? "bg-emerald-600" : ""
      } ${className}`}
    >
      <motion.span
        className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber-300 via-emerald-400 to-emerald-500"
        style={{ scaleX: progresso, transformOrigin: "left center" }}
      />
      <span
        className={`relative z-10 flex items-center justify-center gap-2 transition-colors duration-200 ${
          progresso > 0.45 || concluido ? "text-[#04140c]" : "text-white"
        }`}
      >
        {concluido ? (
          <>
            <motion.span initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 420, damping: 16 }}>
              <Check size={18} strokeWidth={3} />
            </motion.span>
            {textoConcluido}
          </>
        ) : (
          <>
            <motion.span animate={{ y: aSegurar ? [0, -2, 0] : 0 }} transition={{ repeat: aSegurar ? Infinity : 0, duration: 0.6 }}>
              <Hand size={17} />
            </motion.span>
            {aSegurar ? textoAguarde : texto}
          </>
        )}
      </span>
    </button>
  );
}

"use client";

import { useId } from "react";
import { motion } from "framer-motion";

const CAMINHO_CORACAO =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

const ONDA_1 =
  "M-28 4 Q -24.5 0 -21 4 Q -17.5 8 -14 4 Q -10.5 0 -7 4 Q -3.5 8 0 4 Q 3.5 0 7 4 Q 10.5 8 14 4 Q 17.5 0 21 4 Q 24.5 8 28 4 Q 31.5 0 35 4 Q 38.5 8 42 4 V 34 H -28 Z";
const ONDA_2 =
  "M-28 6 Q -24.5 10 -21 6 Q -17.5 2 -14 6 Q -10.5 10 -7 6 Q -3.5 2 0 6 Q 3.5 10 7 6 Q 10.5 2 14 6 Q 17.5 10 21 6 Q 24.5 2 28 6 Q 31.5 10 35 6 Q 38.5 2 42 6 V 34 H -28 Z";

export default function CoracaoLiquido({
  ativo,
  aoClicar,
  tamanho = 20,
  className = "",
}: {
  ativo: boolean;
  aoClicar: () => void;
  tamanho?: number;
  className?: string;
}) {
  const idBruto = useId();
  const id = idBruto.replace(/[^a-zA-Z0-9]/g, "");
  const largura = tamanho + 14;
  const altura = tamanho + 14;

  return (
    <motion.button
      type="button"
      aria-pressed={ativo}
      aria-label={ativo ? "Remover dos favoritos" : "Adicionar aos favoritos"}
      onClick={(evento) => {
        evento.preventDefault();
        evento.stopPropagation();
        aoClicar();
      }}
      whileTap={{ scale: 0.78 }}
      whileHover={{ scale: 1.08 }}
      className={`relative grid place-items-center rounded-full ${className}`}
    >
      <svg width={largura} height={altura} viewBox="0 0 24 24" className="overflow-visible drop-shadow-sm">
        <defs>
          <clipPath id={`coracao-${id}`}>
            <path d={CAMINHO_CORACAO} />
          </clipPath>
        </defs>
        <path
          d={CAMINHO_CORACAO}
          fill={ativo ? "rgba(244,63,94,0.16)" : "rgba(255,255,255,0.55)"}
          stroke={ativo ? "#f43f5e" : "currentColor"}
          strokeWidth={ativo ? 1.7 : 1.5}
          strokeLinejoin="round"
        />
        <g clipPath={`url(#coracao-${id})`}>
          <motion.g
            initial={false}
            animate={{ y: ativo ? 0 : 24 }}
            transition={{ type: "spring", stiffness: 130, damping: 15 }}
          >
            <motion.path
              d={ONDA_1}
              fill="#fb7185"
              animate={ativo ? { x: [0, -14] } : { x: 0 }}
              transition={ativo ? { repeat: Infinity, duration: 2.4, ease: "linear" } : { duration: 0.2 }}
            />
            <motion.path
              d={ONDA_2}
              fill="#f43f5e"
              opacity={0.82}
              animate={ativo ? { x: [-14, 0] } : { x: 0 }}
              transition={ativo ? { repeat: Infinity, duration: 3.6, ease: "linear" } : { duration: 0.2 }}
            />
          </motion.g>
        </g>
      </svg>
      {ativo && (
        <motion.span
          key="pulso"
          initial={{ scale: 0.4, opacity: 0.55 }}
          animate={{ scale: 1.8, opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 rounded-full border border-rose-400"
        />
      )}
    </motion.button>
  );
}

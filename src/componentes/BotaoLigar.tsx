"use client";

import { motion } from "framer-motion";
import { Power } from "lucide-react";

export default function BotaoLigar({
  ligado,
  aoAlternar,
  rotulo = "Vitrine viva",
  className = "",
}: {
  ligado: boolean;
  aoAlternar: () => void;
  rotulo?: string;
  className?: string;
}) {
  const mola = { type: "spring" as const, stiffness: 480, damping: 30 };

  return (
    <button
      type="button"
      onClick={aoAlternar}
      aria-pressed={ligado}
      className={`group inline-flex items-center rounded-full border p-1.5 shadow-lg backdrop-blur transition-colors duration-500 ${
        ligado
          ? "border-emerald-300/60 bg-emerald-400/15 shadow-emerald-500/20"
          : "border-white/15 bg-white/[0.05] shadow-black/20"
      } ${className}`}
    >
      <motion.span
        layout
        transition={mola}
        className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full ${
          ligado
            ? "bg-emerald-400 text-[#04140c] shadow-[0_0_24px_rgba(52,211,153,0.7)]"
            : "bg-white/10 text-white/60"
        }`}
      >
        <motion.span
          animate={{ rotate: ligado ? 360 : 0, scale: ligado ? 1.08 : 1 }}
          transition={{ type: "spring", stiffness: 160, damping: 12 }}
        >
          <Power size={18} strokeWidth={2.6} />
        </motion.span>
      </motion.span>

      <motion.span layout transition={mola} className="flex items-center gap-2.5 overflow-hidden pl-3 pr-4">
        <span className="whitespace-nowrap text-xs font-bold uppercase tracking-[0.22em] text-white/80">{rotulo}</span>
        <span
          className={`relative h-5 w-9 shrink-0 rounded-full transition-colors duration-300 ${
            ligado ? "bg-emerald-400" : "bg-white/15"
          }`}
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 600, damping: 34 }}
            className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow ${ligado ? "right-0.5" : "left-0.5"}`}
          />
        </span>
        <motion.span
          layout
          className={`whitespace-nowrap text-[11px] font-black uppercase tracking-widest ${
            ligado ? "text-emerald-300" : "text-white/40"
          }`}
        >
          {ligado ? "On" : "Off"}
        </motion.span>
      </motion.span>
    </button>
  );
}

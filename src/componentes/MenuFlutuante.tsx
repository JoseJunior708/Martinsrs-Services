"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, LayoutGrid, MessageCircle, Plus, User } from "lucide-react";
import { NUMERO_WHATSAPP } from "@/lib/config";

export default function MenuFlutuante() {
  const [aberto, setAberto] = useState(false);

  const acoes = [
    { rotulo: "Catálogo", href: "/catalogo", icone: LayoutGrid },
    { rotulo: "Minha conta", href: "/conta", icone: User },
    { rotulo: "WhatsApp", href: `https://wa.me/${NUMERO_WHATSAPP}`, icone: MessageCircle, externo: true },
    { rotulo: "Voltar ao topo", acao: () => window.scrollTo({ top: 0, behavior: "smooth" }), icone: ArrowUp },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {aberto &&
          acoes.map((item, indice) => {
            const Icone = item.icone;
            const atraso = indice * 0.055;
            const conteudo = (
              <>
                <span className="hidden text-xs font-bold text-white/90 sm:inline">{item.rotulo}</span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-amber-300">
                  <Icone size={17} />
                </span>
              </>
            );
            const classes =
              "flex items-center gap-2 rounded-full border border-white/10 bg-[#07140e]/95 py-1.5 pl-4 pr-1.5 text-white shadow-xl shadow-black/30 backdrop-blur transition hover:border-amber-300/40 hover:bg-[#0c2118]";
            return (
              <motion.div
                key={item.rotulo}
                initial={{ opacity: 0, scale: 0.35, x: 16, y: 28 }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0, transition: { delay: atraso, type: "spring", stiffness: 360, damping: 22 } }}
                exit={{ opacity: 0, scale: 0.35, x: 10, y: 18, transition: { delay: (acoes.length - indice - 1) * 0.03 } }}
                style={{ transformOrigin: "bottom right" }}
              >
                {item.href ? (
                  item.externo ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className={classes} onClick={() => setAberto(false)}>
                      {conteudo}
                    </a>
                  ) : (
                    <Link href={item.href} className={classes} onClick={() => setAberto(false)}>
                      {conteudo}
                    </Link>
                  )
                ) : (
                  <button type="button" className={classes} onClick={() => { item.acao?.(); setAberto(false); }}>
                    {conteudo}
                  </button>
                )}
              </motion.div>
            );
          })}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label={aberto ? "Fechar menu rápido" : "Abrir menu rápido"}
        aria-expanded={aberto}
        onClick={() => setAberto((valor) => !valor)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        animate={{ rotate: aberto ? 135 : 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 20 }}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#07140e] text-amber-300 shadow-2xl shadow-black/35 ring-1 ring-white/15 hover:bg-[#0c2118]"
      >
        <Plus size={25} strokeWidth={2.4} />
      </motion.button>
    </div>
  );
}

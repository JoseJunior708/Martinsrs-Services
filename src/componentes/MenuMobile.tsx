"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Categoria } from "@/tipos";

type PropriedadesMenuMobile = { estaAberto: boolean; aoFechar: () => void; categorias: Categoria[] };

export default function MenuMobile({ estaAberto, aoFechar, categorias }: PropriedadesMenuMobile) {
  return (
    <AnimatePresence>
      {estaAberto && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={aoFechar} className="fixed inset-0 bg-black/50 z-40 md:hidden" />
          <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "tween", duration: 0.25 }} className="fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-2xl flex flex-col md:hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <span className="font-black text-gray-900">Departamentos</span>
              <button onClick={aoFechar} className="p-2 hover:bg-gray-100 rounded-full"><X size={20} className="text-gray-500" /></button>
            </div>
            <nav className="flex flex-col p-4 gap-1">
              {categorias.map((categoria) => (
                <Link key={categoria.id} href={`/categoria/${categoria.id}`} onClick={aoFechar} className="px-4 py-3 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors">
                  {categoria.titulo}
                </Link>
              ))}
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

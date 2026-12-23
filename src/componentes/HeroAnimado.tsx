"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const variantesContainer = { escondido: {}, visivel: { transition: { staggerChildren: 0.12 } } };
const variantesItem = { escondido: { opacity: 0, y: 16 }, visivel: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };

export default function HeroAnimado() {
  return (
    <section className="relative overflow-hidden bg-gray-900 text-white">
      <div className="absolute inset-0 fundo-gradiente-animado opacity-60" />
      <motion.div variants={variantesContainer} initial="escondido" animate="visivel" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
        <motion.h1 variants={variantesItem} className="text-3xl sm:text-5xl font-black tracking-tight">
          Tudo o que você precisa,<br className="hidden sm:block" /> num só lugar.
        </motion.h1>
        <motion.p variants={variantesItem} className="mt-4 text-gray-300 max-w-xl mx-auto text-base sm:text-lg">
          Faça o seu pedido e finalize diretamente pelo WhatsApp.
        </motion.p>
        <motion.div variants={variantesItem} className="mt-8">
          <Link href="#destaques">
            <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="inline-block bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-emerald-700/30 transition-colors cursor-pointer">
              Ver produtos em destaque
            </motion.span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

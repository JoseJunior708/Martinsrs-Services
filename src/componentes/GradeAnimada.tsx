"use client";

import { motion } from "framer-motion";
import { ReactNode, Children } from "react";

const variantesContainer = { escondido: {}, visivel: { transition: { staggerChildren: 0.06 } } };
const variantesItem = { escondido: { opacity: 0, y: 20 }, visivel: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } } };

export default function GradeAnimada({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={variantesContainer} initial="escondido" whileInView="visivel" viewport={{ once: true, amount: 0.15 }}>
      {Children.map(children, (filho) => (
        <motion.div variants={variantesItem}>{filho}</motion.div>
      ))}
    </motion.div>
  );
}

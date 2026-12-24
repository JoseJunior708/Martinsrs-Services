"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function BotaoIma({
  children,
  className = "",
  forca = 0.32,
}: {
  children: React.ReactNode;
  className?: string;
  forca?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSuave = useSpring(x, { stiffness: 240, damping: 18, mass: 0.45 });
  const ySuave = useSpring(y, { stiffness: 240, damping: 18, mass: 0.45 });

  const aoMover = (evento: React.PointerEvent<HTMLDivElement>) => {
    const elemento = ref.current;
    if (!elemento) return;
    const caixa = elemento.getBoundingClientRect();
    const desvioX = evento.clientX - (caixa.left + caixa.width / 2);
    const desvioY = evento.clientY - (caixa.top + caixa.height / 2);
    x.set(desvioX * forca);
    y.set(desvioY * forca);
  };

  const aoSair = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={aoMover}
      onPointerLeave={aoSair}
      style={{ x: xSuave, y: ySuave }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ProgressoScroll() {
  const { scrollYProgress } = useScroll();
  const escala = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX: escala }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-amber-300 via-emerald-400 to-emerald-600"
    />
  );
}

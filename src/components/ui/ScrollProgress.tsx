"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Ultra-thin scroll progress hairline anchored subtly at the very top edge
 * of the viewport — tracks progression through the portfolio smoothly.
 */
export function ScrollProgress() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2px] bg-gradient-to-r from-[#9333FF] via-[#D946EF] to-[#60A5FA] opacity-85"
    />
  );
}

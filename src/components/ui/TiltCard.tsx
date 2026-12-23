"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Maximum tilt rotation in degrees (defaults to subtle 3deg). */
  maxTilt?: number;
  /** Perspective depth in px. */
  perspective?: number;
}

const SPRING_CONFIG = { stiffness: 220, damping: 26, mass: 0.65 };

/**
 * Restrained cursor-responsive 3D tilt wrapper for prominent cards.
 * Uses GPU transforms via Motion values (zero React re-renders during hover),
 * disables automatically on touch pointers and prefers-reduced-motion, and
 * keeps its subtle sheen strictly pointer-events-none so inner links remain
 * 100% clickable.
 */
export function TiltCard({
  children,
  className,
  maxTilt = 3,
  perspective = 1100,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const sheenOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, SPRING_CONFIG);
  const rotateY = useSpring(rawRotateY, SPRING_CONFIG);
  const smoothSheenOpacity = useSpring(sheenOpacity, {
    stiffness: 180,
    damping: 26,
  });

  const sheenBackground = useMotionTemplate`radial-gradient(460px circle at ${sheenX}% ${sheenY}%, rgba(180, 74, 255, 0.085), transparent 62%)`;

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const normX = (event.clientX - rect.left) / rect.width; // 0..1
    const normY = (event.clientY - rect.top) / rect.height; // 0..1

    // Invert X/Y slightly so the surface leans naturally toward pointer depth
    rawRotateY.set((normX - 0.5) * 2 * maxTilt);
    rawRotateX.set((0.5 - normY) * 2 * maxTilt);

    sheenX.set(normX * 100);
    sheenY.set(normY * 100);
    sheenOpacity.set(1);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    sheenOpacity.set(0);
  };

  if (prefersReducedMotion) {
    return <div className={cn("relative", className)}>{children}</div>;
  }

  return (
    <div style={{ perspective }} className="relative h-full">
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
        className={cn("relative h-full", className)}
      >
        {children}

        {/* Subtle non-blocking cursor illumination */}
        <motion.div
          aria-hidden="true"
          style={{
            background: sheenBackground,
            opacity: smoothSheenOpacity,
          }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
        />
      </motion.div>
    </div>
  );
}

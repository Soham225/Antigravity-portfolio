"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Respects user OS reduced-motion preferences across all Motion animations.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

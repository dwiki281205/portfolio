"use client";

import type { ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useIsDesktop } from "@/hooks/useIsDesktop";

interface ScrollVelocitySkewProps {
  children: ReactNode;
  className?: string;
  maxSkew?: number;
}

export function ScrollVelocitySkew({
  children,
  className = "",
  maxSkew = 2.5,
}: ScrollVelocitySkewProps) {
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useFinePointer();
  const isDesktop = useIsDesktop();

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const rawSkew = useTransform(
    scrollVelocity,
    [-2600, 0, 2600],
    [-maxSkew, 0, maxSkew]
  );

  const skewY = useSpring(rawSkew, {
    stiffness: 180,
    damping: 20,
    mass: 0.65,
  });

  const enabled = isFinePointer && isDesktop && !prefersReducedMotion;

  return (
    <motion.div
      style={
        enabled ? { skewY, transformOrigin: "center center" } : undefined
      }
      className={
        enabled ? `will-change-transform ${className}`.trim() : className
      }
    >
      {children}
    </motion.div>
  );
}

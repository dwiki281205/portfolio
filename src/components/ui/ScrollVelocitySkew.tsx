"use client";

import { useEffect, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useIsDesktop } from "@/hooks/useIsDesktop";

interface ScrollVelocitySkewProps {
  children: ReactNode;
  className?: string;
  maxSkew?: number;
}

function ScrollSkewDriver({
  targetSkew,
  maxSkew,
}: {
  targetSkew: MotionValue<number>;
  maxSkew: number;
}) {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const rawSkew = useTransform(
    scrollVelocity,
    [-2600, 0, 2600],
    [-maxSkew, 0, maxSkew]
  );

  const smoothSkew = useSpring(rawSkew, {
    stiffness: 180,
    damping: 20,
    mass: 0.65,
  });

  useMotionValueEvent(smoothSkew, "change", (latest) => {
    targetSkew.set(latest);
  });

  return null;
}

export function ScrollVelocitySkew({
  children,
  className = "",
  maxSkew = 2.5,
}: ScrollVelocitySkewProps) {
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useFinePointer();
  const isDesktop = useIsDesktop();
  const skewY = useMotionValue(0);

  const enabled = isFinePointer && isDesktop && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) {
      skewY.set(0);
    }
  }, [enabled, skewY]);

  return (
    <motion.div
      style={
        enabled ? { skewY, transformOrigin: "center center" } : undefined
      }
      className={
        enabled ? `will-change-transform ${className}`.trim() : className
      }
    >
      {enabled && <ScrollSkewDriver targetSkew={skewY} maxSkew={maxSkew} />}
      {children}
    </motion.div>
  );
}

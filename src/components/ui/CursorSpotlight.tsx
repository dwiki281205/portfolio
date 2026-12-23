"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { useTheme } from "@/components/providers/ThemeProvider";

export function CursorSpotlight() {
  const isFinePointer = useFinePointer();
  const isDesktop = useIsDesktop();
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();

  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24, mass: 0.6 });

  const darkSpotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(0, 245, 160, 0.085), rgba(0, 217, 245, 0.04) 42%, transparent 72%)`;
  const lightSpotlight = useMotionTemplate`radial-gradient(480px circle at ${smoothX}px ${smoothY}px, rgba(5, 150, 105, 0.075), rgba(8, 145, 178, 0.035) 42%, transparent 72%)`;

  const enabled = isFinePointer && isDesktop && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [enabled, mouseX, mouseY]);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        background: theme === "light" ? lightSpotlight : darkSpotlight,
      }}
      className="pointer-events-none fixed inset-0 z-[1] hidden transition-opacity duration-500 [@media(pointer:fine)]:block"
    />
  );
}

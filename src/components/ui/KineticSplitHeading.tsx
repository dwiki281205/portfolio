"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useIsDesktop } from "@/hooks/useIsDesktop";

interface KineticSplitHeadingProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  rightSlot?: ReactNode;
}

export function KineticSplitHeading({
  eyebrow,
  title,
  subtitle,
  rightSlot,
}: KineticSplitHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const range = isDesktop ? 36 : 20;
  const rawRight = useTransform(scrollYProgress, [0, 1], [-range, range]);
  const rawLeft = useTransform(scrollYProgress, [0, 1], [range, -range]);

  const driftRight = useSpring(rawRight, { stiffness: 150, damping: 24 });
  const driftLeft = useSpring(rawLeft, { stiffness: 150, damping: 24 });

  const enableDrift = !prefersReducedMotion;

  return (
    <div
      ref={containerRef}
      className="relative z-10 mb-10 flex flex-col justify-between gap-5 border-b border-emerald-400/15 pb-7 sm:mb-12 sm:gap-6 sm:pb-8 lg:flex-row lg:items-end"
    >
      <div className="min-w-0 space-y-3">
        <motion.div
          style={enableDrift ? { x: driftRight } : undefined}
          className="will-change-transform"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-surface px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted sm:px-4 sm:py-1.5 sm:text-xs md:backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
            <span>{eyebrow}</span>
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {title}
          </h2>
        </motion.div>

        {subtitle && (
          <motion.p
            style={enableDrift ? { x: driftLeft } : undefined}
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted will-change-transform sm:text-sm sm:tracking-[0.16em]"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {rightSlot && <div className="min-w-0 shrink-0">{rightSlot}</div>}
    </div>
  );
}

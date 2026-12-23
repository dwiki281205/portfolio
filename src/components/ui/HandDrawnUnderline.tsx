"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface HandDrawnUnderlineProps {
  children: ReactNode;
  className?: string;
}

export function HandDrawnUnderline({
  children,
  className = "",
}: HandDrawnUnderlineProps) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 14"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1 left-0 z-0 h-2.5 w-full overflow-visible"
      >
        <defs>
          <linearGradient id="neonUnderlineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00F5A0" />
            <stop offset="100%" stopColor="#00D9F5" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 2 9 Q 60 3 115 8 T 218 6"
          fill="none"
          stroke="url(#neonUnderlineGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 0.95 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        />
      </svg>
    </span>
  );
}

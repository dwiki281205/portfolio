"use client";

import { motion, useReducedMotion } from "framer-motion";

interface RotatingStampProps {
  className?: string;
}

export function RotatingStamp({ className = "" }: RotatingStampProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`relative flex h-20 w-20 items-center justify-center rounded-full border border-emerald-400/30 bg-[#0B1522] shadow-md select-none sm:h-24 sm:w-24 md:h-28 md:w-28 md:bg-[#0B1522]/85 md:shadow-[0_0_24px_rgba(0,245,160,0.18)] md:backdrop-blur-md ${className}`}
    >
      <motion.svg
        viewBox="0 0 120 120"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        className="h-full w-full overflow-visible"
      >
        <defs>
          <path
            id="stampCirclePath"
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <text
          fontSize="8.8"
          fontWeight="600"
          letterSpacing="2.1"
          fill="#00F5A0"
          className="font-mono uppercase"
        >
          <textPath href="#stampCirclePath" startOffset="0%">
            • FULL-STACK DEV • OPEN TO INTERN • PADANG ID
          </textPath>
        </text>
      </motion.svg>

      <div className="absolute flex h-5 w-5 items-center justify-center rounded-full border border-cyan-400/50 bg-[#050B14] sm:h-6 sm:w-6 md:h-7 md:w-7">
        <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-[#00F5A0] to-[#00D9F5] shadow-[0_0_10px_#00F5A0] md:h-2.5 md:w-2.5" />
      </div>
    </div>
  );
}

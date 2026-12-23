"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

interface FloatingDoodlesProps {
  variant?: "hero" | "about" | "projects" | "skills" | "contact";
}

export function FloatingDoodles({ variant = "hero" }: FloatingDoodlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxFast = useTransform(scrollYProgress, [0, 1], [-22, 26]);
  const parallaxSlow = useTransform(scrollYProgress, [0, 1], [16, -20]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Neon crosshair mark */}
      {(variant === "hero" || variant === "projects" || variant === "contact") && (
        <motion.div
          style={prefersReducedMotion ? undefined : { y: parallaxFast }}
          className="absolute left-4 top-8 sm:left-8 sm:top-12"
        >
          <motion.svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [-5, 5], rotate: [-12, 12] }
            }
            transition={{
              duration: 4.5,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            className="text-emerald-400/50"
          >
            <path
              d="M12 2V22M2 12H22"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <circle cx="12" cy="12" r="2.2" fill="#00D9F5" />
          </motion.svg>
        </motion.div>
      )}

      {/* Curly braces pill */}
      {(variant === "hero" || variant === "about" || variant === "skills") && (
        <motion.div
          style={prefersReducedMotion ? undefined : { y: parallaxSlow }}
          className="absolute right-5 top-10 sm:right-10 sm:top-12"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [4, -6], rotate: [3, -4] }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            className="rounded-lg border border-emerald-400/25 bg-[#0B1522] px-2.5 py-1 font-mono text-[11px] font-medium text-[#00F5A0] md:bg-[#0B1522]/70 md:backdrop-blur-md"
          >
            {"{ }"}
          </motion.div>
        </motion.div>
      )}

      {/* Neon wave */}
      {(variant === "about" || variant === "skills" || variant === "contact") && (
        <motion.div
          style={prefersReducedMotion ? undefined : { y: parallaxFast }}
          className="absolute bottom-8 left-5 sm:bottom-12 sm:left-8"
        >
          <motion.svg
            width="44"
            height="14"
            viewBox="0 0 44 14"
            fill="none"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [-4, 4], rotate: [-3, 3] }
            }
            transition={{
              duration: 4.2,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            className="text-cyan-400/60"
          >
            <path
              d="M2 7C6.5 2 11 2 15.5 7C20 12 24.5 12 29 7C33.5 2 38 2 42 7"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </motion.svg>
        </motion.div>
      )}

      {/* Diamond spark */}
      {(variant === "hero" || variant === "projects") && (
        <motion.div
          style={prefersReducedMotion ? undefined : { y: parallaxSlow }}
          className="absolute bottom-10 right-5 sm:bottom-14 sm:right-10"
        >
          <motion.svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [5, -5], rotate: [0, 22] }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          >
            <path
              d="M10 1L12.1 7.9L19 10L12.1 12.1L10 19L7.9 12.1L1 10L7.9 7.9L10 1Z"
              stroke="#00F5A0"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>
      )}
    </div>
  );
}

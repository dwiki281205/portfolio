"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          lerp: 0.075,
          duration: 1.3,
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.5,
        }}
      >
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}

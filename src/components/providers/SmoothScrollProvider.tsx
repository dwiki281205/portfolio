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
          syncTouch: false,
          wheelMultiplier: 0.95,
        }}
      >
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}

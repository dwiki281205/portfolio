"use client";

import { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { MARQUEE_STACK } from "@/data/portfolio";

function wrap(min: number, max: number, value: number): number {
  const rangeSize = max - min;
  return ((((value - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

interface KineticTapeProps {
  direction: 1 | -1;
  baseSpeed?: number;
  tiltClass: string;
  barClass: string;
  items: readonly string[];
}

function KineticTape({
  direction,
  baseSpeed = 4.6,
  tiltClass,
  barClass,
  items,
}: KineticTapeProps) {
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const baseX = useMotionValue(direction === 1 ? -50 : 0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 38,
    stiffness: 320,
  });

  const lastDirection = useRef<number>(direction);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || isHovered) return;

    const clampedDelta = Math.min(delta, 50) / 1000;
    const rawVel = smoothVelocity.get() / 260;
    const clampedVel = Math.max(-5, Math.min(5, rawVel));

    if (clampedVel > 0.1) {
      lastDirection.current = direction;
    } else if (clampedVel < -0.1) {
      lastDirection.current = -direction;
    }

    const baseMove = lastDirection.current * baseSpeed;
    const scrollBoost = direction * clampedVel * 6.5;
    const next = baseX.get() + (baseMove + scrollBoost) * clampedDelta;
    baseX.set(wrap(-50, 0, next));
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative -mx-8 overflow-hidden py-3.5 shadow-[0_0_24px_rgba(0,245,160,0.18)] ${tiltClass} ${barClass}`}
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { x }}
        className="flex w-max will-change-transform"
      >
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            aria-hidden={dupIdx === 1}
            className="flex shrink-0 items-center"
          >
            {items.map((tech) => (
              <div
                key={`${dupIdx}-${tech}`}
                className="flex items-center gap-6 px-4 sm:gap-8 sm:px-6"
              >
                <span className="font-mono text-sm font-bold uppercase tracking-[0.16em] text-[#050B14] sm:text-base">
                  {tech}
                </span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#050B14]"
                />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function TechMarquee() {
  const reversedStack = [...MARQUEE_STACK].reverse();

  return (
    <section
      aria-label="Tech stack utama"
      className="relative overflow-x-clip py-12 sm:py-16"
    >
      <div className="space-y-3 sm:space-y-4">
        {/* Tape 1: Emerald Neon #00F5A0 with dark #050B14 text */}
        <KineticTape
          direction={-1}
          baseSpeed={4.6}
          tiltClass="-rotate-[1.35deg] z-10"
          barClass="border-y border-[#050B14]/30 bg-[#00F5A0]"
          items={MARQUEE_STACK}
        />

        {/* Tape 2: Electric Cyan #00D9F5 with dark #050B14 text */}
        <KineticTape
          direction={1}
          baseSpeed={4.2}
          tiltClass="rotate-[1.35deg]"
          barClass="border-y border-[#050B14]/30 bg-[#00D9F5]"
          items={reversedStack}
        />
      </div>
    </section>
  );
}

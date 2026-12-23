"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useIsDesktop } from "@/hooks/useIsDesktop";

const SECTION_SPEECH: Array<{ id: string; bubble: string }> = [
  { id: "top", bubble: "Halo! Scroll yuk 👇" },
  { id: "tentang", bubble: "Kenalan dulu~ ✨" },
  { id: "proyek", bubble: "Ini karya-karyanya 🚀" },
  { id: "keahlian", bubble: "Skill full-stack nih ⚡" },
  { id: "kontak", bubble: "Yuk ajak magang! 🤝" },
];

const STAR_SPARKS = [
  { id: 1, label: "✦", x: -34, y: -32, color: "text-[#00F5A0]" },
  { id: 2, label: "⚡", x: 26, y: -38, color: "text-[#00D9F5]" },
  { id: 3, label: "✨", x: -38, y: 12, color: "text-[#00F5A0]" },
  { id: 4, label: "✦", x: 24, y: 24, color: "text-[#00D9F5]" },
  { id: 5, label: "💚", x: -12, y: -44, color: "" },
] as const;

export function ScrollCompanion() {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const { scrollY, scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const bubbleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastBubbleRef = useRef<string>("Halo! Scroll yuk 👇");

  const [bubbleText, setBubbleText] = useState("Halo! Scroll yuk 👇");
  const [jumpKey, setJumpKey] = useState(0);
  const [mobileBubbleOpen, setMobileBubbleOpen] = useState(false);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 24,
    restDelta: 0.001,
  });

  const mascotTop = useTransform(smoothProgress, [0, 1], ["4%", "88%"]);

  const rawTilt = useTransform(scrollVelocity, [-2400, 0, 2400], [-14, 0, 14]);
  const mascotTilt = useSpring(rawTilt, {
    stiffness: 200,
    damping: 20,
    mass: 0.6,
  });

  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const elements = SECTION_SPEECH.map((item) => ({
      el: document.getElementById(item.id),
      bubble: item.bubble,
    })).filter(
      (entry): entry is { el: HTMLElement; bubble: string } =>
        entry.el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = elements.find((item) => item.el === entry.target);
            if (match && match.bubble !== lastBubbleRef.current) {
              lastBubbleRef.current = match.bubble;
              setBubbleText(match.bubble);
              setMobileBubbleOpen(true);
              if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
              bubbleTimerRef.current = setTimeout(() => {
                setMobileBubbleOpen(false);
              }, 2000);
            }
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    for (const item of elements) {
      observer.observe(item.el);
    }

    return () => observer.disconnect();
  }, []);

  const handleMascotClick = () => {
    setJumpKey((prev) => prev + 1);
    setMobileBubbleOpen(true);
    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = setTimeout(() => {
      setMobileBubbleOpen(false);
    }, 2200);
  };

  const mascotSvg = (size: number) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 3V7"
        stroke="#00F5A0"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="3" r="2" fill="#00F5A0" />
      <rect
        x="5"
        y="7"
        width="22"
        height="18"
        rx="6"
        fill="#061A17"
        stroke="#00F5A0"
        strokeWidth="1.8"
      />
      <rect
        x="7.5"
        y="11"
        width="17"
        height="8"
        rx="3.5"
        fill="#050B14"
        stroke="#00D9F5"
        strokeWidth="1.4"
      />
      <rect
        x="11"
        y="13.2"
        width="2.6"
        height="3.6"
        rx="1.3"
        fill="#00F5A0"
        className="mascot-eye"
      />
      <rect
        x="18.4"
        y="13.2"
        width="2.6"
        height="3.6"
        rx="1.3"
        fill="#00D9F5"
        className="mascot-eye"
      />
      <path
        d="M13 21.5C14.3 22.5 17.7 22.5 19 21.5"
        stroke="#00F5A0"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );

  /* Mobile (< md): Continuous gentle bobbing, scroll-velocity tilt, auto-show 2s bubble on section change */
  if (!isDesktop) {
    return (
      <div
        aria-label="Maskot pemandu scroll"
        className="fixed bottom-4 right-3 z-40 flex items-center"
      >
        <AnimatePresence>
          {mobileBubbleOpen && (
            <motion.div
              key={`mob-bubble-${bubbleText}`}
              initial={{ opacity: 0, x: 10, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8, scale: 0.9 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="sleek-card mr-2.5 max-w-[190px] truncate rounded-full px-3 py-1.5 font-mono text-[11px] font-medium text-ink shadow-[0_0_16px_rgba(0,245,160,0.2)]"
            >
              {bubbleText}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [-3, 3] }}
          transition={{
            type: "tween",
            duration: 2.1,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          style={prefersReducedMotion ? undefined : { rotate: mascotTilt }}
          className="relative"
        >
          {jumpKey > 0 && (
            <div
              key={jumpKey}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-50"
            >
              {STAR_SPARKS.map((spark) => (
                <motion.span
                  key={spark.id}
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                  animate={{
                    x: spark.x,
                    y: spark.y,
                    scale: [0.6, 1.25, 0.7],
                    opacity: [1, 1, 0],
                  }}
                  transition={{
                    type: "tween",
                    duration: 0.75,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`absolute text-xs select-none ${spark.color}`}
                >
                  {spark.label}
                </motion.span>
              ))}
            </div>
          )}

          <motion.button
            type="button"
            onClick={handleMascotClick}
            key={`mob-jump-${jumpKey}`}
            initial={jumpKey > 0 ? { y: 0, scale: 1 } : false}
            animate={
              jumpKey > 0
                ? { y: [0, -16, 0], scale: [1, 1.15, 1] }
                : undefined
            }
            whileTap={{ scale: 0.88 }}
            transition={{
              type: "tween",
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-label={`Maskot bot: ${bubbleText}. Ketuk untuk lihat pesan!`}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/40 bg-[#0B1522]/90 shadow-[0_0_16px_rgba(0,245,160,0.25)] backdrop-blur-md"
          >
            {mascotSvg(22)}
          </motion.button>
        </motion.div>
      </div>
    );
  }

  /* Desktop (md+): Vertical neon rail + scroll-following mascot + speech bubble */
  return (
    <div
      aria-label="Maskot pemandu scroll"
      className="pointer-events-none fixed right-4 top-24 bottom-20 z-40 flex w-10 justify-center lg:right-6"
    >
      <div className="relative h-full w-[2px] rounded-full bg-emerald-500/25 shadow-[0_0_12px_rgba(0,245,160,0.2)]">
        <motion.div
          style={prefersReducedMotion ? undefined : { scaleY: smoothProgress }}
          className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#00F5A0] to-[#00D9F5] shadow-[0_0_10px_rgba(0,245,160,0.55)]"
        />
      </div>

      <motion.div
        style={
          prefersReducedMotion
            ? { top: "50%" }
            : { top: mascotTop, rotate: mascotTilt }
        }
        className="pointer-events-auto absolute -translate-y-1/2"
      >
        <div className="relative flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={bubbleText}
              initial={{ opacity: 0, x: 8, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 6, scale: 0.92 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="sleek-card absolute right-full mr-3 hidden whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-ink shadow-[0_0_18px_rgba(0,245,160,0.16)] lg:flex"
            >
              <span>{bubbleText}</span>
            </motion.div>
          </AnimatePresence>

          {jumpKey > 0 && (
            <div
              key={jumpKey}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-50"
            >
              {STAR_SPARKS.map((spark) => (
                <motion.span
                  key={spark.id}
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                  animate={{
                    x: spark.x,
                    y: spark.y,
                    scale: [0.6, 1.35, 0.7],
                    opacity: [1, 1, 0],
                  }}
                  transition={{
                    type: "tween",
                    duration: 0.75,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`absolute text-sm select-none ${spark.color}`}
                >
                  {spark.label}
                </motion.span>
              ))}
            </div>
          )}

          <motion.button
            type="button"
            onClick={handleMascotClick}
            key={`jump-${jumpKey}`}
            initial={jumpKey > 0 ? { y: 0, scale: 1 } : false}
            animate={
              jumpKey > 0
                ? { y: [0, -18, 0], scale: [1, 1.18, 1] }
                : undefined
            }
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            transition={{
              type: "tween",
              duration: 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-label={`Maskot bot: ${bubbleText}. Klik untuk lompat!`}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/40 bg-[#0B1522]/90 shadow-[0_0_20px_rgba(0,245,160,0.28)] backdrop-blur-md transition-colors hover:border-cyan-400/70"
          >
            {mascotSvg(28)}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

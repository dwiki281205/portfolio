"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const STORAGE_KEY = "dwiki-preloader-seen-v1";

const PRELOADER_STEPS = [
  { text: "Menyeduh kopi...", index: "01" },
  { text: "Merapikan div...", index: "02" },
  { text: "Siap Magang! 🚀", index: "03" },
] as const;

const emptySubscribe = () => () => {};

export function PreloaderCurtain() {
  const prefersReducedMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [dismissed, setDismissed] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const alreadySeen =
    isClient && window.sessionStorage.getItem(STORAGE_KEY) === "1";
  const shouldShow =
    isClient && !prefersReducedMotion && !alreadySeen && !dismissed;

  useEffect(() => {
    if (!shouldShow) return;

    const t1 = window.setTimeout(() => setStepIndex(1), 380);
    const t2 = window.setTimeout(() => setStepIndex(2), 760);
    const t3 = window.setTimeout(() => {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
      setDismissed(true);
    }, 1220);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [shouldShow]);

  const handleSkip = () => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    }
    setDismissed(true);
  };

  const currentStep = PRELOADER_STEPS[stepIndex] ?? PRELOADER_STEPS[0];

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          key="preloader-curtain"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleSkip}
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center border-b border-emerald-400/20 bg-[#050B14] px-6 text-[#F1F5F9]"
        >
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-[#0B1522]/85 px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
              <span className="font-mono text-xs tracking-[0.2em] text-[#94A3B8]">
                {currentStep.index} / 03
              </span>
            </div>

            <div className="min-h-[3.25rem] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentStep.text}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="text-2xl font-bold tracking-tight sm:text-4xl"
                >
                  {currentStep.text}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-emerald-400/20">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: (stepIndex + 1) / PRELOADER_STEPS.length }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#00F5A0] to-[#00D9F5]"
              />
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#94A3B8]">
              dwiki. — klik untuk lewati
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

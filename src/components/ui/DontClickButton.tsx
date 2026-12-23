"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MessageCircle, RotateCcw, Sparkles, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";

const PROGRESS_MESSAGES = [
  "Eh, dibilangin jangan diklik 😅",
  "Bandelll, masih diklik juga 👀",
  "Sekali lagi beneran meledak nih... 💣",
  "Oke kamu menang! Aktifin Mode Overdrive? ⚡",
] as const;

const EMOJI_BURST = [
  { id: 1, emoji: "🚀", x: -64, y: 38, rotate: -22 },
  { id: 2, emoji: "💎", x: 64, y: 42, rotate: 20 },
  { id: 3, emoji: "💻", x: -42, y: 66, rotate: -14 },
  { id: 4, emoji: "⚡", x: 42, y: 68, rotate: 18 },
  { id: 5, emoji: "✨", x: 0, y: 76, rotate: 10 },
  { id: 6, emoji: "🎉", x: -74, y: 10, rotate: -30 },
  { id: 7, emoji: "🎉", x: 74, y: 12, rotate: 28 },
  { id: 8, emoji: "👀", x: 0, y: -38, rotate: -8 },
] as const;

interface EasterEggContextValue {
  clicks: number;
  triggerClick: () => void;
}

const EasterEggContext = createContext<EasterEggContextValue | null>(null);

export function EasterEggProvider({ children }: { children: ReactNode }) {
  const [clicks, setClicks] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [showAchievement, setShowAchievement] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerClick = useCallback(() => {
    setClicks((prev) => {
      const nextClicks = prev + 1;
      if (nextClicks >= 5) {
        setShowToast(false);
        setShowAchievement(true);
      } else {
        setShowToast(true);
        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }
        timerRef.current = setTimeout(() => {
          setShowToast(false);
        }, 3400);
      }
      return nextClicks;
    });
  }, []);

  const handleReset = () => {
    setShowAchievement(false);
    setShowToast(false);
    setClicks(0);
  };

  const activeMessage =
    clicks >= 1 && clicks <= 4 ? PROGRESS_MESSAGES[clicks - 1] : "";

  return (
    <EasterEggContext.Provider value={{ clicks, triggerClick }}>
      {children}

      {/* Progressive Toast (Clicks 1 - 4) */}
      <AnimatePresence>
        {showToast && activeMessage && (
          <motion.div
            key={`toast-${clicks}`}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 left-1/2 z-[90] flex w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 items-center justify-center gap-2.5 rounded-2xl border border-emerald-400/35 bg-[#0B1522]/94 px-4 py-3 text-center font-mono text-xs font-medium text-[#F1F5F9] shadow-[0_0_28px_rgba(0,245,160,0.2)] backdrop-blur-xl sm:bottom-6 sm:px-5 sm:py-3.5 sm:text-sm"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
            <span>{activeMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click 5 Achievement Unlocked Modal */}
      <AnimatePresence>
        {showAchievement && (
          <motion.div
            key="achievement-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAchievement(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="achievement-title"
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-emerald-400/40 bg-[#0B1522]/95 p-6 text-[#F1F5F9] shadow-[0_0_50px_rgba(0,245,160,0.22)] backdrop-blur-xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setShowAchievement(false)}
                aria-label="Tutup banner achievement"
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/25 bg-[#050B14] text-[#94A3B8] transition-colors hover:border-cyan-400/60 hover:text-[#F1F5F9]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3.5 py-1 font-mono text-xs font-semibold text-[#00F5A0]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>5/5 CLICKS COMPLETE</span>
              </div>

              <h3
                id="achievement-title"
                className="mt-4 pr-8 text-xl font-bold leading-snug tracking-tight sm:text-2xl"
              >
                🎉 ACHIEVEMENT UNLOCKED: Rekruter Penasaran! Langsung hire Dwiki
                magang yuk 🤝
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                Kamu berhasil menaklukkan tombol terlarang! Kalau tertarik
                diskusi magang atau kolaborasi proyek full-stack, langsung
                hubungi Dwiki lewat jalur cepat di bawah ini:
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00D9F5] px-5 py-2.5 font-mono text-xs font-bold text-[#050B14] shadow-[0_0_20px_rgba(0,245,160,0.3)] transition-opacity hover:opacity-90 sm:flex-none"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat WhatsApp</span>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-[#050B14] px-5 py-2.5 font-mono text-xs font-semibold text-[#F1F5F9] transition-colors hover:border-cyan-400/60 sm:flex-none"
                >
                  <Mail className="h-4 w-4 text-[#00D9F5]" />
                  <span>Kirim Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className="ml-auto inline-flex min-h-[44px] items-center gap-1.5 px-2 font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#00F5A0]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </EasterEggContext.Provider>
  );
}

interface DontClickButtonProps {
  className?: string;
  fullWidth?: boolean;
  onTriggered?: () => void;
}

export function DontClickButton({
  className = "",
  fullWidth = false,
  onTriggered,
}: DontClickButtonProps) {
  const ctx = useContext(EasterEggContext);
  const [localBurst, setLocalBurst] = useState(0);

  const clicks = ctx?.clicks ?? 0;
  const isOverdrive = clicks >= 4;

  const handleClick = () => {
    setLocalBurst((prev) => prev + 1);
    ctx?.triggerClick();
    onTriggered?.();
  };

  return (
    <div
      className={`relative inline-flex items-center ${fullWidth ? "w-full" : ""} ${className}`}
    >
      {localBurst > 0 && (
        <div
          key={localBurst}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-50"
        >
          {EMOJI_BURST.map((item) => (
            <motion.span
              key={item.id}
              initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
              animate={{
                x: item.x,
                y: item.y,
                scale: [0.6, 1.35, 0.9],
                opacity: [1, 1, 0],
                rotate: item.rotate,
              }}
              transition={{
                type: "tween",
                duration: 0.95,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute text-lg select-none"
            >
              {item.emoji}
            </motion.span>
          ))}
        </div>
      )}

      <MagneticButton strength={0.22} className={fullWidth ? "w-full" : ""}>
        <motion.button
          type="button"
          onClick={handleClick}
          whileHover={{ rotate: [-1, 2, -1], scale: 1.03 }}
          whileTap={{
            scale: 0.93,
            transition: { type: "spring", stiffness: 350, damping: 18 },
          }}
          transition={{
            type: "tween",
            duration: 0.35,
            ease: "easeInOut",
          }}
          className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border px-4 font-mono text-xs font-medium transition-colors md:backdrop-blur-md ${
            fullWidth ? "w-full" : ""
          } ${
            isOverdrive
              ? "border-cyan-400/70 bg-gradient-to-r from-[#00F5A0]/20 to-[#00D9F5]/20 text-ink shadow-[0_0_20px_rgba(0,245,160,0.3)]"
              : "border-emerald-400/25 bg-surface text-ink hover:border-cyan-400/55 hover:shadow-[0_0_16px_rgba(0,217,245,0.2)]"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0] shadow-[0_0_6px_#00F5A0]" />
          <span>Jangan Diklik</span>
          <span>👀</span>
          {clicks > 0 && clicks < 5 && (
            <span className="ml-0.5 rounded-full bg-emerald-400/20 px-1.5 text-[10px] font-bold text-accent">
              {clicks}/5
            </span>
          )}
        </motion.button>
      </MagneticButton>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Award,
  Clock,
  GraduationCap,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  ABOUT_CONTENT,
  CERTIFICATION_LIST,
  EDUCATION_LIST,
} from "@/data/portfolio";
import { HandDrawnUnderline } from "@/components/ui/HandDrawnUnderline";
import { FloatingDoodles } from "@/components/ui/FloatingDoodles";
import { KineticSplitHeading } from "@/components/ui/KineticSplitHeading";
import { ScrollVelocitySkew } from "@/components/ui/ScrollVelocitySkew";

const SLEEK_SPRING = { type: "spring", stiffness: 240, damping: 18 } as const;

const PADANG_MOODS = [
  "Online di Padang — Lagi semangat ngoding",
  "Lagi ngopi ☕ — Nunggu build selesai",
  "Mode debug 🐛 — Menjinakkan error jam 2 pagi",
  "Open to Intern 🚀 — Siap bangun fitur baru",
] as const;

function formatPadangTime(): string {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  })
    .format(new Date())
    .replace(/\./g, ":");
}

interface RevealWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function RevealWord({ word, progress, range }: RevealWordProps) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block text-ink">
      {word}
    </motion.span>
  );
}

function WordByWordParagraphs({
  paragraphs,
}: {
  paragraphs: readonly string[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 90%", "end 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 26,
    restDelta: 0.001,
  });

  const wordGroups = paragraphs.map((p) => p.split(" "));
  const totalWords = wordGroups.reduce((sum, words) => sum + words.length, 0);

  let runningIndex = 0;

  return (
    <div
      ref={containerRef}
      className="mt-6 space-y-4 text-base font-medium leading-relaxed sm:text-lg"
    >
      {prefersReducedMotion
        ? paragraphs.map((paragraph, idx) => (
            <p key={idx} className="text-ink">
              {paragraph}
            </p>
          ))
        : wordGroups.map((words, pIdx) => (
            <p key={pIdx} className="flex flex-wrap gap-x-[0.3em] gap-y-1">
              {words.map((word, wIdx) => {
                const idx = runningIndex++;
                const start = (idx / Math.max(1, totalWords)) * 0.85;
                const end = Math.min(1, start + 0.16);
                return (
                  <RevealWord
                    key={`${pIdx}-${wIdx}`}
                    word={word}
                    progress={smoothProgress}
                    range={[start, end]}
                  />
                );
              })}
            </p>
          ))}
    </div>
  );
}

interface TimelineRailProps {
  gradientClass: string;
  children: ReactNode;
}

function TimelineRail({ gradientClass, children }: TimelineRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 82%", "end 58%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={railRef} className="relative pl-7">
      <div
        aria-hidden="true"
        className="absolute bottom-3 left-[7px] top-3 w-px bg-emerald-400/20"
      />
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { scaleY }}
        className={`absolute bottom-3 left-[6.5px] top-3 w-[2px] origin-top rounded-full ${gradientClass}`}
      />
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export function AboutSection() {
  const [padangClock, setPadangClock] = useState<string>("--:--:--");
  const [moodIndex, setMoodIndex] = useState(0);

  useEffect(() => {
    const tick = () => setPadangClock(formatPadangTime());
    const initTimer = window.setTimeout(tick, 0);
    const interval = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(interval);
    };
  }, []);

  const currentMood = PADANG_MOODS[moodIndex] ?? PADANG_MOODS[0];

  return (
    <section
      id="tentang"
      className="relative mx-auto max-w-6xl overflow-x-clip px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <FloatingDoodles variant="about" />

      <KineticSplitHeading
        eyebrow={`01 / ${ABOUT_CONTENT.eyebrow}`}
        title={
          <>
            Tentang &amp; <HandDrawnUnderline>Perjalanan</HandDrawnUnderline>
          </>
        }
        subtitle="Full-Stack Engineering • Agile & Scrum • Politeknik Negeri Padang"
      />

      <ScrollVelocitySkew className="relative z-10">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Bento 1: Bio Card with Word-by-Word Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={SLEEK_SPRING}
            className="sleek-card min-w-0 flex flex-col justify-between rounded-2xl p-6 sm:p-8 md:col-span-7"
          >
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-surface-muted/70 px-3.5 py-1 font-mono text-[11px] font-medium text-muted">
                <Terminal className="h-3.5 w-3.5 text-accent" />
                <span>End-to-End Web Builder</span>
              </div>

              <h3 className="text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl">
                {ABOUT_CONTENT.heading}
              </h3>

              <WordByWordParagraphs paragraphs={ABOUT_CONTENT.paragraphs} />
            </div>
          </motion.div>

          {/* Bento 2: Live Padang Status + IPK & Scrum Cards */}
          <div className="grid min-w-0 grid-cols-1 gap-5 md:col-span-5">
            <motion.button
              type="button"
              onClick={() =>
                setMoodIndex((prev) => (prev + 1) % PADANG_MOODS.length)
              }
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileTap={{ scale: 0.93 }}
              transition={{ type: "spring", stiffness: 350, damping: 18 }}
              className="sleek-card flex min-h-[128px] flex-col justify-between rounded-2xl p-5 text-left sm:p-6"
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-surface-muted/70 px-3 py-1 font-mono text-xs font-medium text-ink">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00F5A0] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00F5A0]" />
                  </span>
                  <Clock className="h-3.5 w-3.5 text-accent-secondary" />
                  <span>{padangClock} WIB</span>
                </span>
                <span className="font-mono text-[11px] text-muted">
                  Klik ganti mood ↻
                </span>
              </div>

              <div className="mt-5 min-h-[3.2rem]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentMood}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="text-base font-semibold leading-snug text-ink sm:text-lg"
                  >
                    {currentMood}
                  </motion.p>
                </AnimatePresence>
              </div>
            </motion.button>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...SLEEK_SPRING, delay: 0.06 }}
                className="sleek-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    IPK
                  </span>
                  <span className="rounded-full border border-emerald-400/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                    PNP
                  </span>
                </div>
                <div className="mt-4">
                  <p className="bg-gradient-to-r from-[#059669] to-[#0891B2] bg-clip-text font-mono text-3xl font-bold tracking-tight text-transparent dark:from-[#00F5A0] dark:to-[#00D9F5]">
                    3.52
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-muted">
                    Skala 4.00
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...SLEEK_SPRING, delay: 0.12 }}
                className="sleek-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Workflow
                  </span>
                  <Sparkles className="h-4 w-4 text-[#00D9F5]" />
                </div>
                <div className="mt-4">
                  <p className="text-lg font-bold leading-tight text-ink">
                    Agile &amp; Scrum
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-muted">
                    Team &amp; Solo
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bento 3: Pendidikan Animated Drawing Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...SLEEK_SPRING, delay: 0.08 }}
            className="sleek-card min-w-0 rounded-2xl p-6 sm:p-8 md:col-span-6"
          >
            <div className="mb-6 flex items-center justify-between border-b border-emerald-400/15 pb-4">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-4 w-4 text-[#00F5A0]" />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink">
                  Pendidikan
                </h3>
              </div>
              <span className="font-mono text-[11px] text-muted">Timeline</span>
            </div>

            <TimelineRail gradientClass="bg-gradient-to-b from-[#00F5A0] to-[#00D9F5] shadow-[0_0_8px_rgba(0,245,160,0.6)]">
              {EDUCATION_LIST.map((edu, index) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ ...SLEEK_SPRING, delay: index * 0.08 }}
                  className="sleek-card relative rounded-2xl p-4"
                >
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.65, opacity: 0.35 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: false, amount: 0.55 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute -left-[26px] top-5 h-3 w-3 rounded-full border-2 border-[#050B14] bg-[#00F5A0] shadow-[0_0_10px_#00F5A0]"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-bold text-ink">
                        {edu.institution}
                      </h4>
                      <p className="mt-0.5 text-sm text-muted">{edu.program}</p>
                    </div>
                    <span className="rounded-full border border-emerald-400/25 bg-surface-muted/70 px-3 py-0.5 font-mono text-xs text-ink">
                      {edu.period}
                    </span>
                  </div>

                  {edu.detail && (
                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-accent/10 px-2.5 py-0.5 font-mono text-xs font-medium text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>{edu.detail}</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </TimelineRail>
          </motion.div>

          {/* Bento 4: Sertifikasi Animated Drawing Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...SLEEK_SPRING, delay: 0.14 }}
            className="sleek-card min-w-0 rounded-2xl p-6 sm:p-8 md:col-span-6"
          >
            <div className="mb-6 flex items-center justify-between border-b border-emerald-400/15 pb-4">
              <div className="flex items-center gap-2.5">
                <Award className="h-4 w-4 text-[#00D9F5]" />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink">
                  Sertifikasi
                </h3>
              </div>
              <span className="font-mono text-[11px] text-[#00D9F5]">02</span>
            </div>

            <TimelineRail gradientClass="bg-gradient-to-b from-[#00D9F5] to-[#00F5A0] shadow-[0_0_8px_rgba(0,217,245,0.6)]">
              {CERTIFICATION_LIST.map((cert, index) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ ...SLEEK_SPRING, delay: index * 0.08 }}
                  className="sleek-card relative rounded-2xl p-4"
                >
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.65, opacity: 0.35 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: false, amount: 0.55 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute -left-[26px] top-5 h-3 w-3 rounded-full border-2 border-[#050B14] bg-[#00D9F5] shadow-[0_0_10px_#00D9F5]"
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold leading-snug text-ink sm:text-base">
                        {cert.title}
                      </h4>
                      <p className="mt-1.5 font-mono text-xs text-muted">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-cyan-400/30 bg-accent-secondary/10 px-3 py-0.5 font-mono text-xs font-medium text-accent-secondary">
                      {cert.year}
                    </span>
                  </div>
                </motion.div>
              ))}
            </TimelineRail>
          </motion.div>
        </div>
      </ScrollVelocitySkew>
    </section>
  );
}

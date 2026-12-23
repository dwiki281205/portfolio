"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Database, Layers, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { HandDrawnUnderline } from "@/components/ui/HandDrawnUnderline";
import { FloatingDoodles } from "@/components/ui/FloatingDoodles";
import { KineticSplitHeading } from "@/components/ui/KineticSplitHeading";
import { ScrollVelocitySkew } from "@/components/ui/ScrollVelocitySkew";

const CATEGORY_ICONS = {
  languages: Code2,
  frameworks: Layers,
  "database-devops": Database,
  tools: Wrench,
} as const;

const BENTO_SPANS = [
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
] as const;

const POP_EMOJIS = ["⚡", "🔥", "✨", "🚀"] as const;

interface SkillPillProps {
  skill: string;
  categoryIndex: number;
  skillIndex: number;
}

function SkillPill({ skill, categoryIndex, skillIndex }: SkillPillProps) {
  const [popCount, setPopCount] = useState(0);
  const [glowFlash, setGlowFlash] = useState(false);
  const glowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (glowTimerRef.current) clearTimeout(glowTimerRef.current);
    };
  }, []);

  const popEmoji =
    POP_EMOJIS[(categoryIndex + skillIndex + popCount) % POP_EMOJIS.length];

  const handleTap = () => {
    setPopCount((c) => c + 1);
    setGlowFlash(true);
    if (glowTimerRef.current) clearTimeout(glowTimerRef.current);
    glowTimerRef.current = setTimeout(() => {
      setGlowFlash(false);
    }, 450);
  };

  return (
    <li className="relative inline-block">
      <AnimatePresence>
        {popCount > 0 && (
          <motion.span
            key={popCount}
            aria-hidden="true"
            initial={{ opacity: 1, y: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 0, y: -30, scale: 1.3, rotate: 10 }}
            exit={{ opacity: 0 }}
            transition={{
              type: "tween",
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none absolute -top-4 left-1/2 z-30 -translate-x-1/2 text-base select-none"
          >
            {popEmoji}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={handleTap}
        initial={{ opacity: 0, y: 20, scale: 0.85 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.15 }}
        whileHover={{ y: -3 }}
        whileTap={{
          scale: 0.93,
          transition: { type: "spring", stiffness: 350, damping: 18 },
        }}
        transition={{
          type: "spring",
          stiffness: 240,
          damping: 16,
          mass: 0.65,
          delay: categoryIndex * 0.04 + skillIndex * 0.025,
        }}
        className={`min-h-[40px] cursor-pointer select-none rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
          glowFlash
            ? "border-[#00F5A0] bg-[#00F5A0]/15 text-accent shadow-[0_0_22px_rgba(0,245,160,0.55)]"
            : "border-emerald-400/20 bg-surface-muted/70 text-ink hover:border-cyan-400/60 hover:text-accent hover:shadow-[0_0_18px_rgba(0,245,160,0.28)]"
        }`}
      >
        {skill}
      </motion.button>
    </li>
  );
}

export function SkillsSection() {
  return (
    <section
      id="keahlian"
      className="relative mx-auto max-w-6xl overflow-x-clip px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <FloatingDoodles variant="skills" />

      <KineticSplitHeading
        eyebrow="03 / Keahlian Teknis"
        title={
          <>
            <HandDrawnUnderline>Keahlian</HandDrawnUnderline> &amp; Perangkat
          </>
        }
        subtitle="Ketuk pill keahlian untuk efek membal ⚡"
      />

      <ScrollVelocitySkew className="relative z-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon =
              CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ??
              Code2;
            const spanClass = BENTO_SPANS[index] ?? "lg:col-span-6";

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 17,
                  mass: 0.7,
                  delay: index * 0.05,
                }}
                className={`sleek-card min-w-0 flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-emerald-400/15 pb-4">
                    <span className="font-mono text-xs font-semibold text-accent">
                      {category.number}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-400/25 bg-surface-muted/70 text-accent-secondary">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-ink sm:text-xl">
                    {category.label}
                  </h3>

                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {category.items.map((skill, skillIdx) => (
                      <SkillPill
                        key={skill}
                        skill={skill}
                        categoryIndex={index}
                        skillIndex={skillIdx}
                      />
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </ScrollVelocitySkew>
    </section>
  );
}

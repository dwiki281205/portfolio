"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLenis } from "lenis/react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FloatingDoodles } from "@/components/ui/FloatingDoodles";
import { HandDrawnUnderline } from "@/components/ui/HandDrawnUnderline";
import { KineticSplitHeading } from "@/components/ui/KineticSplitHeading";
import { ScrollVelocitySkew } from "@/components/ui/ScrollVelocitySkew";
import { useIsDesktop } from "@/hooks/useIsDesktop";

export function ContactSection() {
  const lenis = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();

  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgRange = isDesktop ? 150 : 70;
  const kineticTextX = useTransform(
    scrollYProgress,
    [0, 1],
    [-bgRange, bgRange]
  );

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.3 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <section
        id="kontak"
        ref={sectionRef}
        className="relative mx-auto max-w-6xl overflow-x-clip px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
      >
        <FloatingDoodles variant="contact" />

        {/* Kinetic Scroll Background Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 -translate-y-1/2 overflow-hidden select-none"
        >
          <motion.p
            style={!prefersReducedMotion ? { x: kineticTextX } : undefined}
            className="whitespace-nowrap text-[3.5rem] font-extrabold tracking-tighter text-[#00F5A0]/[0.04] sm:text-[8rem] lg:text-[11.5rem]"
          >
            LET&apos;S WORK TOGETHER • LET&apos;S WORK TOGETHER
          </motion.p>
        </div>

        <KineticSplitHeading
          eyebrow="04 / Kontak & Kolaborasi"
          title={
            <>
              Mari <HandDrawnUnderline>Terhubung</HandDrawnUnderline>
            </>
          }
          subtitle="Terbuka untuk Magang & Pengembangan Produk Web"
        />

        <ScrollVelocitySkew className="relative z-10">
          <div className="sleek-card rounded-2xl p-7 sm:p-12 lg:p-14">
            <h3 className="max-w-3xl text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl lg:text-4xl">
              Punya proyek seru atau lowongan magang? Yuk ngobrol langsung.
            </h3>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 18,
                delay: 0.08,
              }}
              className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base"
            >
              Jika Anda membutuhkan Full-Stack Web Developer untuk program
              magang, proyek produk digital, atau diskusi teknis seputar
              Laravel, Vue.js, Next.js, dan Docker, pilih kanal di bawah ini.
            </motion.p>

            {/* Interactive Contact Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 18,
                delay: 0.14,
              }}
              className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {/* Email Card + Animated Copy Button */}
              <div className="sleek-card min-w-0 flex flex-col justify-between rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-surface-muted/70 text-accent">
                    <Mail className="h-4 w-4" />
                  </span>

                  <MagneticButton strength={0.22}>
                    <motion.button
                      type="button"
                      onClick={handleCopyEmail}
                      whileTap={{ scale: 0.93 }}
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 18,
                      }}
                      aria-label="Salin alamat email"
                      className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors sm:min-h-[34px] sm:px-3.5 sm:py-1.5 ${
                        copied
                          ? "border-emerald-400/60 bg-gradient-to-r from-[#00F5A0] to-[#00D9F5] font-bold text-[#050B14]"
                          : "border-emerald-400/25 bg-surface-muted/70 text-ink hover:border-cyan-400/55"
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <motion.span
                            key="copied"
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.6, opacity: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 18,
                            }}
                            className="inline-flex items-center gap-1.5"
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>Tersalin! ✨</span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.85, opacity: 0 }}
                            transition={{ duration: 0.16 }}
                            className="inline-flex items-center gap-1.5"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin Email</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </MagneticButton>
                </div>

                <div className="mt-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="mt-1 inline-flex items-center gap-1.5 break-all text-sm font-semibold text-ink transition-colors hover:text-[#00F5A0]"
                  >
                    <span>{SITE_CONFIG.email}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>

              {/* WhatsApp Magnetic Card */}
              <MagneticButton strength={0.14} className="w-full">
                <motion.a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.93 }}
                  transition={{ type: "spring", stiffness: 350, damping: 18 }}
                  className="sleek-card group flex h-full w-full flex-col justify-between rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-surface-muted/70 text-accent-secondary">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00F5A0]" />
                  </div>

                  <div className="mt-6">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      WhatsApp
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink">
                      {SITE_CONFIG.whatsappDisplay}
                    </p>
                  </div>
                </motion.a>
              </MagneticButton>

              {/* GitHub Magnetic Card */}
              <MagneticButton strength={0.14} className="w-full">
                <motion.a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.93 }}
                  transition={{ type: "spring", stiffness: 350, damping: 18 }}
                  className="sleek-card group flex h-full w-full flex-col justify-between rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-surface-muted/70 text-accent">
                      <GitHubIcon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00D9F5]" />
                  </div>

                  <div className="mt-6">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      GitHub
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink">
                      {SITE_CONFIG.githubHandle}
                    </p>
                  </div>
                </motion.a>
              </MagneticButton>
            </motion.div>
          </div>
        </ScrollVelocitySkew>
      </section>

      {/* Neon Emerald Footer */}
      <footer className="border-t border-emerald-400/15 pb-16 md:pb-0">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-muted">
            {SITE_CONFIG.footerText}
          </p>

          <MagneticButton strength={0.26}>
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileTap={{ scale: 0.93 }}
              transition={{ type: "spring", stiffness: 350, damping: 18 }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-emerald-400/25 bg-surface px-4 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-cyan-400/55 hover:text-[#00F5A0] hover:shadow-[0_0_16px_rgba(0,245,160,0.2)] sm:min-h-[36px] sm:py-1.5 md:backdrop-blur-md"
            >
              <span>Kembali ke atas</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </motion.button>
          </MagneticButton>
        </div>
      </footer>
    </>
  );
}

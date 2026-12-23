"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowDownToLine, ArrowRight, FolderGit2, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { SafeImage } from "@/components/ui/SafeImage";
import { EDITORIAL_EASE, RevealText } from "@/components/ui/RevealText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FloatingDoodles } from "@/components/ui/FloatingDoodles";
import { RotatingStamp } from "@/components/ui/RotatingStamp";
import { ScrollVelocitySkew } from "@/components/ui/ScrollVelocitySkew";
import { DontClickButton } from "@/components/ui/DontClickButton";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useIsDesktop } from "@/hooks/useIsDesktop";

interface StickerConfig {
  id: string;
  label: string;
  rotate: number;
  positionClass: string;
}

const HERO_STICKERS: StickerConfig[] = [
  {
    id: "fullstack",
    label: "Full-Stack Dev ⚡",
    rotate: -5,
    positionClass: "md:-left-10 lg:-left-20 md:top-10",
  },
  {
    id: "padang",
    label: "Padang, ID 🌴",
    rotate: 5,
    positionClass: "md:-right-4 lg:-right-6 md:bottom-24",
  },
  {
    id: "intern",
    label: "Open to Intern ✨",
    rotate: -4,
    positionClass: "md:-left-8 lg:-left-16 md:bottom-14",
  },
  {
    id: "stack",
    label: "Laravel & Next.js 🚀",
    rotate: 3,
    positionClass: "md:left-8 md:-bottom-7",
  },
];

const MOBILE_PILLS = [
  { id: "mob-fs", label: "Full-Stack Dev ⚡", floatDelay: 0 },
  { id: "mob-pd", label: "Padang, ID 🌴", floatDelay: 0.35 },
  { id: "mob-in", label: "Open to Intern ✨", floatDelay: 0.7 },
] as const;

const ROTATING_TAGLINES = [
  "Full-Stack Web Developer ⚡",
  "Pemburu Bug Jam 2 Pagi 🐛",
  "Tukang Rakit Laravel, Vue & Next.js 🛠️",
  "Siap Diajak Magang & Ngopi ☕",
] as const;

const BURST_PARTICLES = [
  { id: 1, label: "🙌", x: -56, y: -64, rotate: -18, isDot: false },
  { id: 2, label: "✨", x: 52, y: -72, rotate: 22, isDot: false },
  { id: 3, label: "⚡", x: -72, y: -12, rotate: -26, isDot: false },
  { id: 4, label: "🚀", x: 74, y: -20, rotate: 16, isDot: false },
  { id: 5, label: "👋", x: 6, y: -84, rotate: 8, isDot: false },
  { id: 6, label: "", x: -34, y: -48, rotate: 0, isDot: true },
  { id: 7, label: "", x: 34, y: -52, rotate: 0, isDot: true },
  { id: 8, label: "", x: -64, y: 24, rotate: 0, isDot: true },
  { id: 9, label: "", x: 64, y: 22, rotate: 0, isDot: true },
] as const;

const TAP_SPRING = { type: "spring", stiffness: 350, damping: 18 } as const;

export function HeroSection() {
  const lenis = useLenis();
  const heroRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const mobileTrayRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const photoSecretTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useFinePointer();
  const isDesktop = useIsDesktop();

  const [taglineIndex, setTaglineIndex] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [photoTaps, setPhotoTaps] = useState(0);
  const [showPhotoSecret, setShowPhotoSecret] = useState(false);

  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${spotX}% ${spotY}%, rgba(0,245,160,0.16), rgba(0,217,245,0.06) 45%, transparent 72%)`;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked parallax active across both mobile and desktop!
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const textFadeOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const frameParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    isDesktop ? [0, -34] : [0, -16]
  );
  const imageParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    isDesktop ? [-16, 26] : [-12, 16]
  );
  const stampParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    isDesktop ? [0, -56] : [0, -26]
  );

  const enableScrollParallax = !prefersReducedMotion;
  const enableDesktopTextFade = isDesktop && !prefersReducedMotion;
  const enableDesktopPointer =
    isDesktop && isFinePointer && !prefersReducedMotion;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % ROTATING_TAGLINES.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (photoSecretTimerRef.current)
        clearTimeout(photoSecretTimerRef.current);
    };
  }, []);

  const handleScrollToProjects = () => {
    const target = document.getElementById("proyek");
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -84, duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSayHi = () => {
    setBurstKey((prev) => prev + 1);
    setShowToast(true);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setShowToast(false);
    }, 2800);
  };

  const handlePhotoTap = () => {
    const nextTap = photoTaps + 1;
    if (nextTap >= 3) {
      setPhotoTaps(0);
      setShowPhotoSecret(true);
      if (photoSecretTimerRef.current) {
        clearTimeout(photoSecretTimerRef.current);
      }
      photoSecretTimerRef.current = setTimeout(() => {
        setShowPhotoSecret(false);
      }, 3200);
    } else {
      setPhotoTaps(nextTap);
    }
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableDesktopPointer || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const currentTagline =
    ROTATING_TAGLINES[taglineIndex] ?? ROTATING_TAGLINES[0];

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative mx-auto w-full max-w-6xl overflow-x-clip px-4 pt-8 pb-20 sm:px-6 sm:pt-16 sm:pb-28 lg:px-8 lg:pt-24 lg:pb-36"
    >
      <FloatingDoodles variant="hero" />

      <ScrollVelocitySkew maxSkew={1.8}>
        <div className="relative z-10 grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Text & CTAs */}
          <motion.div
            style={
              enableDesktopTextFade
                ? { y: textParallaxY, opacity: textFadeOpacity }
                : undefined
            }
            className="min-w-0 w-full lg:col-span-7"
          >
            {/* Availability Pill with subtle continuous floating */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [-2.5, 2.5] }}
              transition={{
                type: "tween",
                duration: 2.8,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
              className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-emerald-400/25 bg-surface px-3.5 py-2 sm:mb-7 sm:rounded-full sm:px-4 sm:py-1.5 md:backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00F5A0] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
              </span>
              <span className="font-mono text-xs font-medium leading-snug tracking-wide text-muted sm:text-sm">
                {SITE_CONFIG.availability}
              </span>
            </motion.div>

            {/* Masked Headline */}
            <h1 className="max-w-full break-words text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              <RevealText delay={0.08} duration={0.78}>
                Muhamad Dwiki
              </RevealText>
              <RevealText delay={0.18} duration={0.78}>
                <span className="inline-flex max-w-full flex-wrap items-baseline gap-2.5">
                  <span>Darmawan</span>
                  <span
                    aria-hidden="true"
                    className="hidden h-3 w-3 rounded-full bg-gradient-to-tr from-[#00F5A0] to-[#00D9F5] shadow-[0_0_12px_rgba(0,245,160,0.7)] sm:inline-block"
                  />
                </span>
              </RevealText>
            </h1>

            {/* Rotating Funny Tagline Pill */}
            <div className="mt-5 min-h-[2.75rem] w-full max-w-full sm:mt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTagline}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-emerald-400/25 bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-ink shadow-sm sm:rounded-full sm:px-4 sm:text-sm md:shadow-[0_0_18px_rgba(0,245,160,0.08)] md:backdrop-blur-md"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D9F5]" />
                  <span className="break-words">{currentTagline}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Subheadline */}
            <div className="mt-4 w-full max-w-xl sm:mt-5">
              <RevealText delay={0.28} duration={0.78}>
                <p className="break-words text-sm leading-relaxed text-muted sm:text-lg">
                  {SITE_CONFIG.subheadline}
                </p>
              </RevealText>
            </div>

            {/* Touch-Friendly CTA Buttons (min-h-[44px], bouncy whileTap) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 0.34,
              }}
              className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <MagneticButton strength={0.26} className="w-full sm:w-auto">
                <motion.button
                  type="button"
                  onClick={handleScrollToProjects}
                  whileTap={{ scale: 0.93 }}
                  transition={TAP_SPRING}
                  className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00D9F5] px-6 py-2.5 text-sm font-bold text-[#050B14] shadow-[0_0_24px_rgba(0,245,160,0.3)] transition-opacity hover:opacity-90 sm:w-auto"
                >
                  <span>Lihat Proyek</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.button>
              </MagneticButton>

              <MagneticButton strength={0.26} className="w-full sm:w-auto">
                <motion.a
                  href={SITE_CONFIG.cvPath}
                  download
                  whileTap={{ scale: 0.93 }}
                  transition={TAP_SPRING}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full border border-emerald-400/30 bg-surface px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-cyan-400/60 hover:shadow-[0_0_20px_rgba(0,217,245,0.16)] sm:w-auto md:backdrop-blur-md"
                >
                  <ArrowDownToLine className="h-4 w-4 text-accent" />
                  <span>Unduh CV</span>
                </motion.a>
              </MagneticButton>

              <div className="w-full md:hidden">
                <DontClickButton fullWidth />
              </div>
            </motion.div>

            {/* Metadata Bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3 border-t border-emerald-400/15 pt-5 sm:mt-10 sm:gap-4 sm:pt-6"
            >
              <div className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                <FolderGit2 className="h-3.5 w-3.5 text-accent" />
                <span className="font-semibold text-ink">
                  {SITE_CONFIG.projectCountStat}
                </span>
                <span>Production &amp; Team</span>
              </div>

              <span className="h-3.5 w-px bg-emerald-400/20" />

              <div className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                <MapPin className="h-3.5 w-3.5 text-accent-secondary" />
                <span className="font-semibold text-ink">
                  {SITE_CONFIG.location}
                </span>
              </div>

              <span className="hidden font-mono text-[11px] text-muted lg:ml-auto lg:inline-block">
                (coba geser stiker &amp; klik foto 3x ✨)
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column: Portrait Card with Mobile + Desktop Scroll Parallax */}
          <motion.div
            style={
              enableScrollParallax ? { y: frameParallaxY } : undefined
            }
            className="relative mx-auto w-full max-w-full min-w-0 sm:max-w-[380px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[400px]"
          >
            {/* Rotating Stamp with scroll parallax + gentle floating */}
            <motion.div
              style={
                enableScrollParallax ? { y: stampParallaxY } : undefined
              }
              className="pointer-events-none absolute right-1 -top-7 z-30 sm:-right-4 sm:-top-9 lg:-right-8 lg:-top-11"
            >
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [-4, 4] }}
                transition={{
                  type: "tween",
                  duration: 3.0,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                }}
              >
                <RotatingStamp />
              </motion.div>
            </motion.div>

            {/* Desktop Draggable Stickers */}
            {isDesktop &&
              HERO_STICKERS.map((sticker, index) => (
                <motion.div
                  key={sticker.id}
                  drag
                  dragConstraints={heroRef}
                  dragElastic={0.4}
                  dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
                  initial={{ opacity: 0, scale: 0.9, rotate: sticker.rotate }}
                  animate={{ opacity: 1, scale: 1, rotate: sticker.rotate }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                    delay: 0.35 + index * 0.08,
                  }}
                  whileHover={{ scale: 1.06 }}
                  whileDrag={{ scale: 1.1, rotate: 0, zIndex: 50 }}
                  className={`absolute z-30 hidden cursor-grab touch-none select-none items-center gap-2 rounded-full border border-emerald-400/25 bg-white/90 px-3.5 py-1.5 font-mono text-xs font-medium text-ink shadow-[0_0_18px_rgba(0,245,160,0.14)] backdrop-blur-md active:cursor-grabbing dark:bg-[#0B1522]/85 md:inline-flex ${sticker.positionClass}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0]" />
                  <span>{sticker.label}</span>
                </motion.div>
              ))}

            {/* Secret 3x Photo Tap Pop Badge */}
            <AnimatePresence>
              {showPhotoSecret && (
                <motion.div
                  key="photo-secret-badge"
                  initial={{ opacity: 0, y: 14, scale: 0.6 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.85 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  role="status"
                  className="absolute -top-12 left-1/2 z-40 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-full border border-cyan-400/60 bg-[#0B1522]/95 px-4 py-2 text-center font-mono text-xs font-bold text-[#00F5A0] shadow-[0_0_24px_rgba(0,217,245,0.3)] backdrop-blur-md"
                >
                  Iya iya, emang ganteng kok 😎✨
                </motion.div>
              )}
            </AnimatePresence>

            {/* Floating Toast for "Say Hi 👋" */}
            <AnimatePresence>
              {showToast && !showPhotoSecret && (
                <motion.div
                  key="say-hi-toast"
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 280, damping: 20 }}
                  role="status"
                  className="absolute -top-12 left-1/2 z-40 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-400/40 bg-[#0B1522]/95 px-4 py-1.5 font-mono text-xs font-medium text-[#F1F5F9] shadow-[0_0_22px_rgba(0,245,160,0.22)] backdrop-blur-md"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0]" />
                  <span>Halo! Makasih udah mampir 🙌</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Neon Glass Portrait Card (Tap 3x for secret!) */}
            <motion.div
              ref={cardRef}
              onPointerMove={handleCardPointerMove}
              initial={{ opacity: 0, y: 20, rotate: isDesktop ? -1.5 : 0 }}
              animate={{ opacity: 1, y: 0, rotate: isDesktop ? -1.5 : 0 }}
              whileHover={isDesktop ? { rotate: 0, scale: 1.02 } : undefined}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
              className="sleek-card group relative rounded-2xl p-2.5 pb-4"
            >
              <motion.button
                type="button"
                onClick={handlePhotoTap}
                whileTap={{ scale: 0.98 }}
                transition={TAP_SPRING}
                aria-label="Foto profil Muhamad Dwiki Darmawan"
                className="relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-xl border border-emerald-400/20 bg-surface-muted text-left focus-visible:outline-2 focus-visible:outline-[#00F5A0]"
              >
                <motion.div
                  style={
                    enableScrollParallax ? { y: imageParallaxY } : undefined
                  }
                  className="relative -top-[4%] h-[108%] w-full"
                >
                  <SafeImage
                    src={SITE_CONFIG.profileImage}
                    alt={`Foto profil ${SITE_CONFIG.name}`}
                    fallbackTitle={SITE_CONFIG.name}
                    variant="profile"
                    priority
                    sizes="(max-width: 1024px) 90vw, 400px"
                    className="grayscale-[25%] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </motion.div>

                {enableDesktopPointer && (
                  <motion.div
                    aria-hidden="true"
                    style={{ background: spotlightBg }}
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-emerald-300/15 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
                />
              </motion.button>

              <div className="mt-3.5 flex items-center justify-between gap-2 px-1.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold tracking-tight text-ink">
                    Muhamad Dwiki Darmawan
                  </p>
                  <p className="truncate font-mono text-[11px] text-muted">
                    D3 Manajemen Informatika • IPK 3.52
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-emerald-400/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                  2026
                </span>
              </div>

              {/* Sleek "Say Hi 👋" Corner Button */}
              <div className="mt-3 flex justify-end sm:mt-0 sm:block">
                <div className="relative sm:absolute sm:-bottom-4 sm:-right-4 sm:z-30">
                  {burstKey > 0 && (
                    <div
                      key={burstKey}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-1/2"
                    >
                      {BURST_PARTICLES.map((p) => (
                        <motion.span
                          key={p.id}
                          initial={{
                            x: 0,
                            y: 0,
                            scale: 0.4,
                            opacity: 1,
                            rotate: 0,
                          }}
                          animate={{
                            x: p.x,
                            y: p.y,
                            scale: p.isDot ? [0.6, 1.2, 0] : [0.7, 1.15, 0.8],
                            opacity: [1, 1, 0],
                            rotate: p.rotate,
                          }}
                          transition={{
                            type: "tween",
                            duration: 0.85,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={
                            p.isDot
                              ? "absolute block h-2 w-2 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]"
                              : "absolute text-base select-none"
                          }
                        >
                          {p.isDot ? null : p.label}
                        </motion.span>
                      ))}
                    </div>
                  )}

                  <motion.button
                    type="button"
                    onClick={handleSayHi}
                    whileHover={{ scale: 1.06, y: -2 }}
                    whileTap={{ scale: 0.93 }}
                    transition={TAP_SPRING}
                    className="relative inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-emerald-400/40 bg-white px-4 py-2 font-mono text-xs font-semibold text-ink shadow-md transition-colors hover:border-cyan-400/70 dark:bg-[#0B1522] md:bg-white/95 md:shadow-[0_0_20px_rgba(0,245,160,0.2)] md:backdrop-blur-md dark:md:bg-[#0B1522]/95"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0]" />
                    <span>Say Hi</span>
                    <span>👋</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Mobile (< md): Interactive floating + tap-bounce / bounded snap-back draggable pills */}
            <div
              ref={mobileTrayRef}
              className="mt-6 flex flex-wrap items-center justify-center gap-2.5 overflow-x-clip py-2 md:hidden"
            >
              {MOBILE_PILLS.map((pill, idx) => (
                <motion.div
                  key={pill.id}
                  animate={
                    prefersReducedMotion ? undefined : { y: [-3, 3] }
                  }
                  transition={{
                    type: "tween",
                    duration: 2.4,
                    delay: pill.floatDelay,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                  }}
                >
                  <motion.div
                    drag
                    dragConstraints={mobileTrayRef}
                    dragElastic={0.25}
                    dragSnapToOrigin
                    whileTap={{
                      scale: 0.9,
                      rotate: idx % 2 === 0 ? -5 : 5,
                    }}
                    whileDrag={{ scale: 1.08, zIndex: 30 }}
                    transition={TAP_SPRING}
                    className="inline-flex min-h-[38px] cursor-grab touch-none select-none items-center gap-1.5 rounded-full border border-emerald-400/30 bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-ink shadow-sm active:cursor-grabbing dark:bg-[#0B1522]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0]" />
                    <span>{pill.label}</span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </ScrollVelocitySkew>
    </section>
  );
}

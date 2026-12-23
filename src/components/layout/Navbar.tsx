"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowDownToLine, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";
import { useTheme } from "@/components/providers/ThemeProvider";
import { EDITORIAL_EASE } from "@/components/ui/RevealText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DontClickButton } from "@/components/ui/DontClickButton";

const RAIN_DROPS = [
  { id: 1, text: "</>", left: "4%", delay: 0.0, duration: 2.1 },
  { id: 2, text: "⚡", left: "9%", delay: 0.25, duration: 2.4 },
  { id: 3, text: "🚀", left: "14%", delay: 0.1, duration: 2.2 },
  { id: 4, text: "💚", left: "19%", delay: 0.45, duration: 2.0 },
  { id: 5, text: "</>", left: "24%", delay: 0.15, duration: 2.3 },
  { id: 6, text: "⚡", left: "29%", delay: 0.5, duration: 2.1 },
  { id: 7, text: "🚀", left: "34%", delay: 0.05, duration: 2.5 },
  { id: 8, text: "💚", left: "39%", delay: 0.35, duration: 2.2 },
  { id: 9, text: "</>", left: "44%", delay: 0.2, duration: 2.0 },
  { id: 10, text: "⚡", left: "49%", delay: 0.55, duration: 2.3 },
  { id: 11, text: "🚀", left: "54%", delay: 0.12, duration: 2.4 },
  { id: 12, text: "💚", left: "59%", delay: 0.4, duration: 2.1 },
  { id: 13, text: "</>", left: "64%", delay: 0.08, duration: 2.2 },
  { id: 14, text: "⚡", left: "69%", delay: 0.32, duration: 2.5 },
  { id: 15, text: "🚀", left: "74%", delay: 0.18, duration: 2.0 },
  { id: 16, text: "💚", left: "79%", delay: 0.48, duration: 2.3 },
  { id: 17, text: "</>", left: "84%", delay: 0.22, duration: 2.1 },
  { id: 18, text: "⚡", left: "89%", delay: 0.06, duration: 2.4 },
  { id: 19, text: "🚀", left: "94%", delay: 0.38, duration: 2.2 },
] as const;

export function Navbar() {
  const lenis = useLenis();
  const { theme, mounted, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const [logoTaps, setLogoTaps] = useState(0);
  const [hackerMode, setHackerMode] = useState(false);
  const tapResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hackerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (tapResetTimerRef.current) clearTimeout(tapResetTimerRef.current);
      if (hackerTimerRef.current) clearTimeout(hackerTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((item) => item.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);

    if (lenis) {
      lenis.scrollTo(0, { duration: 1.15 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    const nextTap = logoTaps + 1;
    if (tapResetTimerRef.current) clearTimeout(tapResetTimerRef.current);

    if (nextTap >= 5) {
      setLogoTaps(0);
      setHackerMode(true);
      if (hackerTimerRef.current) clearTimeout(hackerTimerRef.current);
      hackerTimerRef.current = setTimeout(() => {
        setHackerMode(false);
      }, 3000);
    } else {
      setLogoTaps(nextTap);
      tapResetTimerRef.current = setTimeout(() => {
        setLogoTaps(0);
      }, 2200);
    }
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);

    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    if (lenis) {
      lenis.scrollTo(target, { offset: -84, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full max-w-full overflow-x-clip transition-colors duration-300 ${
          scrolled
            ? "border-b border-emerald-400/20 bg-bg/96 md:bg-bg/85 md:backdrop-blur-md"
            : "border-b border-transparent bg-bg/92 md:bg-bg/55 md:backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-full items-center justify-between gap-2 px-4 sm:px-6 lg:max-w-6xl lg:px-8">
          {/* Left: Secret 5-tap Logo */}
          <motion.a
            href="#top"
            onClick={handleLogoClick}
            whileHover={{ opacity: 0.85 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 280, damping: 18 }}
            title="dwiki."
            className="inline-flex min-h-[44px] shrink-0 items-center font-sans text-xl font-bold tracking-tight text-ink sm:text-2xl"
          >
            <span>{SITE_CONFIG.brand.replace(".", "")}</span>
            <span className="bg-gradient-to-tr from-[#00F5A0] to-[#00D9F5] bg-clip-text text-transparent">
              .
            </span>
          </motion.a>

          {/* Center: Desktop Navigation Links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 rounded-full border border-emerald-400/20 bg-surface px-1.5 py-1 backdrop-blur-md lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative rounded-full px-4 py-1 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "font-semibold text-[#050B14]"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: "spring", stiffness: 280, damping: 24 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00D9F5] shadow-[0_0_16px_rgba(0,245,160,0.4)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Spacious on 360px mobile, full controls on md+ */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            {/* Desktop/Tablet Easter Egg in top bar */}
            <div className="hidden md:inline-flex">
              <DontClickButton />
            </div>

            <motion.button
              type="button"
              onClick={toggleTheme}
              whileHover={{ scale: 1.06, rotate: 14 }}
              whileTap={{ scale: 0.93 }}
              transition={{ type: "spring", stiffness: 350, damping: 18 }}
              aria-label={
                mounted && theme === "dark"
                  ? "Aktifkan Light Mode"
                  : "Aktifkan Dark Mode"
              }
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/25 bg-surface text-ink transition-colors hover:border-cyan-400/50 hover:shadow-[0_0_14px_rgba(0,217,245,0.2)] md:h-9 md:w-9 md:backdrop-blur-md"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mounted && theme === "light" ? (
                  <motion.span
                    key="moon"
                    initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="flex items-center justify-center"
                  >
                    <Moon className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sun"
                    initial={{ rotate: 45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="flex items-center justify-center"
                  >
                    <Sun className="h-4 w-4 text-accent" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <MagneticButton strength={0.25}>
              <a
                href={SITE_CONFIG.cvPath}
                download
                className="inline-flex h-10 items-center gap-1 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00D9F5] px-3.5 font-mono text-xs font-bold tracking-wide text-[#050B14] shadow-[0_0_18px_rgba(0,245,160,0.3)] transition-opacity hover:opacity-90 md:h-9"
              >
                <span>CV</span>
                <ArrowDownToLine className="h-3.5 w-3.5" />
              </a>
            </MagneticButton>

            <motion.button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              whileTap={{ scale: 0.93 }}
              transition={{ type: "spring", stiffness: 350, damping: 18 }}
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/25 bg-surface text-ink transition-colors hover:border-cyan-400/50 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer with Backdrop & Full Quick Actions */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 top-16 z-30 bg-black/50 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              key="mobile-drawer"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="fixed inset-x-0 top-16 z-40 border-b border-emerald-400/25 bg-bg/96 px-4 py-5 shadow-2xl backdrop-blur-xl sm:px-6 lg:hidden"
            >
              <nav
                aria-label="Navigasi seluler"
                className="flex flex-col divide-y divide-emerald-400/15"
              >
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex min-h-[48px] items-center justify-between py-2.5 text-base font-semibold text-ink transition-colors hover:text-accent"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-accent-secondary">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </nav>

              {/* Drawer Utility Controls: Theme Toggle, Unduh CV, Jangan Diklik */}
              <div className="mt-5 space-y-3 border-t border-emerald-400/20 pt-5">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-emerald-400/25 bg-surface px-4 font-mono text-xs font-semibold text-ink transition-colors hover:border-cyan-400/55"
                  >
                    {mounted && theme === "light" ? (
                      <>
                        <Moon className="h-4 w-4" />
                        <span>Dark Mode</span>
                      </>
                    ) : (
                      <>
                        <Sun className="h-4 w-4 text-accent" />
                        <span>Light Mode</span>
                      </>
                    )}
                  </button>

                  <a
                    href={SITE_CONFIG.cvPath}
                    download
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00D9F5] px-4 font-mono text-xs font-bold text-[#050B14]"
                  >
                    <ArrowDownToLine className="h-4 w-4" />
                    <span>Unduh CV</span>
                  </a>
                </div>

                <DontClickButton
                  fullWidth
                  onTriggered={() => setMobileOpen(false)}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Secret 5x Logo Tap: Neon Code Rain + Hacker Toast (3s) */}
      <AnimatePresence>
        {hackerMode && (
          <>
            <motion.div
              key="hacker-rain"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-none fixed inset-0 z-[92] overflow-hidden"
            >
              {RAIN_DROPS.map((drop) => (
                <motion.span
                  key={drop.id}
                  initial={{ y: "-10vh", opacity: 0 }}
                  animate={{ y: "110vh", opacity: [0, 1, 1, 0] }}
                  transition={{
                    type: "tween",
                    duration: drop.duration,
                    delay: drop.delay,
                    ease: "linear",
                  }}
                  style={{ left: drop.left }}
                  className="absolute font-mono text-base font-bold text-[#00F5A0] drop-shadow-[0_0_8px_rgba(0,245,160,0.8)] sm:text-xl"
                >
                  {drop.text}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              key="hacker-toast"
              initial={{ opacity: 0, y: -20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              role="status"
              aria-live="polite"
              className="fixed left-1/2 top-20 z-[95] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-400/50 bg-[#0B1522]/95 px-5 py-2.5 text-center font-mono text-xs font-bold text-[#00F5A0] shadow-[0_0_28px_rgba(0,245,160,0.3)] backdrop-blur-xl sm:text-sm"
            >
              <span>Mode Hacker Neon Aktif! 😎</span>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

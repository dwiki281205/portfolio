"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLenis } from "lenis/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import { PROJECTS_LIST, type ProjectItem } from "@/data/portfolio";
import { SafeImage } from "@/components/ui/SafeImage";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { HandDrawnUnderline } from "@/components/ui/HandDrawnUnderline";
import { FloatingDoodles } from "@/components/ui/FloatingDoodles";
import { KineticSplitHeading } from "@/components/ui/KineticSplitHeading";
import { ScrollVelocitySkew } from "@/components/ui/ScrollVelocitySkew";

type FilterCategory = "Semua" | "Full-Stack" | "Backend" | "CMS & Web";

const FILTER_OPTIONS: FilterCategory[] = [
  "Semua",
  "Full-Stack",
  "Backend",
  "CMS & Web",
];

const CMS_WEB_IDS = new Set([
  "shelo-bumi-sepayung",
  "repart",
  "sigap-air-dingin",
  "sistem-etiket",
]);

function matchesFilter(project: ProjectItem, filter: FilterCategory): boolean {
  if (filter === "Semua") return true;
  if (filter === "Full-Stack") return project.role === "Full-Stack Developer";
  if (filter === "Backend") return project.role === "Backend Developer";
  return CMS_WEB_IDS.has(project.id);
}

const TAP_SPRING = { type: "spring", stiffness: 350, damping: 18 } as const;

interface ParallaxProjectImageProps {
  project: ProjectItem;
  isDesktop: boolean;
  canUsePointerEffects: boolean;
  prefersReducedMotion: boolean;
  onOpenPreview: (projectId: string) => void;
}

/**
 * Isolated sub-component so frameRef is ALWAYS hydrated on commit
 * in the exact same component where useScroll({ target: frameRef }) runs.
 */
function ParallaxProjectImage({
  project,
  isDesktop,
  canUsePointerEffects,
  prefersReducedMotion,
  onOpenPreview,
}: ParallaxProjectImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [imageHovered, setImageHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const imageScrollScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1, 1.05, 1.02]
  );

  const rawCursorX = useMotionValue(0);
  const rawCursorY = useMotionValue(0);
  const smoothCursorX = useSpring(rawCursorX, { stiffness: 360, damping: 24 });
  const smoothCursorY = useSpring(rawCursorY, { stiffness: 360, damping: 24 });

  const enableDesktopParallax = isDesktop && !prefersReducedMotion;

  const handleImagePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!canUsePointerEffects || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    rawCursorX.set(e.clientX - rect.left);
    rawCursorY.set(e.clientY - rect.top);
  };

  return (
    <div ref={frameRef} className="relative h-full w-full">
      <motion.button
        type="button"
        onClick={() => onOpenPreview(project.id)}
        whileTap={{ scale: 0.98 }}
        transition={TAP_SPRING}
        onPointerEnter={(e) => {
          if (!canUsePointerEffects) return;
          handleImagePointerMove(e);
          setImageHovered(true);
        }}
        onPointerMove={handleImagePointerMove}
        onPointerLeave={() => setImageHovered(false)}
        aria-label={`Buka preview ${project.title}`}
        className={`relative block aspect-video w-full overflow-hidden bg-surface-muted text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00F5A0] lg:h-full ${
          canUsePointerEffects && imageHovered ? "cursor-none" : "cursor-pointer"
        }`}
      >
        <motion.div
          style={
            enableDesktopParallax
              ? { y: imageParallaxY, scale: imageScrollScale }
              : undefined
          }
          className="relative h-full w-full md:-top-[7%] md:h-[114%] motion-reduce:top-0 motion-reduce:h-full"
        >
          <div className="relative h-full w-full md:transition-transform md:duration-700 md:ease-out md:group-hover:scale-105">
            <SafeImage
              src={project.image}
              alt={`Screenshot ${project.title}`}
              fallbackTitle={project.title}
              fallbackSubtitle={project.tech.join(" • ")}
              fallbackIndex={project.number}
              variant="project"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </div>
        </motion.div>

        {canUsePointerEffects && (
          <AnimatePresence>
            {imageHovered && (
              <motion.div
                initial={{ opacity: 0, scale: 0.65 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.65 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                style={{
                  left: smoothCursorX,
                  top: smoothCursorY,
                }}
                className="pointer-events-none absolute z-20 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-emerald-400/50 bg-[#050B14]/90 px-3.5 py-1.5 font-mono text-xs font-medium text-[#00F5A0] shadow-[0_0_20px_rgba(0,245,160,0.3)] backdrop-blur-md"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#00D9F5]" />
                <span>
                  {project.liveUrl ? "Preview ↗" : "Lihat Detail 👀"}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {!canUsePointerEffects && (
          <div className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-[#050B14]/92 px-3 py-1 font-mono text-[11px] font-medium text-[#00F5A0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D9F5]" />
            <span>Preview ↗</span>
          </div>
        )}
      </motion.button>
    </div>
  );
}

interface StackedProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  isDesktop: boolean;
  canUsePointerEffects: boolean;
  prefersReducedMotion: boolean;
  onOpenPreview: (projectId: string) => void;
}

function StackedProjectCard({
  project,
  index,
  total,
  scrollYProgress,
  isDesktop,
  canUsePointerEffects,
  prefersReducedMotion,
  onOpenPreview,
}: StackedProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const isLast = index === total - 1;
  const desktopTargetScale = isLast ? 1 : 1 - (total - index) * 0.045;
  const mobileTargetScale = isLast
    ? 1
    : Math.max(0.95, 1 - (total - 1 - index) * 0.01);
  const startRange = total > 1 ? index / total : 0;

  const rawScale = useTransform(
    scrollYProgress,
    [startRange, 1],
    [1, desktopTargetScale]
  );
  const smoothScale = useSpring(rawScale, {
    stiffness: 220,
    damping: 26,
    restDelta: 0.001,
  });

  const mobileScale = useTransform(
    scrollYProgress,
    [startRange, 1],
    [1, mobileTargetScale]
  );

  const dimOpacity = useTransform(
    scrollYProgress,
    [startRange, Math.min(1, (index + 1.15) / Math.max(1, total))],
    isLast ? [0, 0] : [0, 0.42]
  );

  // Subtle 3D tilt on desktop fine pointer
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const tiltSpringX = useSpring(normX, { stiffness: 240, damping: 20 });
  const tiltSpringY = useSpring(normY, { stiffness: 240, damping: 20 });

  const rotateX = useTransform(tiltSpringY, [-0.5, 0.5], [2.6, -2.6]);
  const rotateY = useTransform(tiltSpringX, [-0.5, 0.5], [-2.6, 2.6]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canUsePointerEffects || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    normX.set((e.clientX - rect.left) / rect.width - 0.5);
    normY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardPointerLeave = () => {
    normX.set(0);
    normY.set(0);
  };

  return (
    <div
      className="sticky top-[var(--stack-top-mob)] mb-12 last:mb-0 md:top-[var(--stack-top-desk)] md:mb-20"
      style={
        {
          "--stack-top-mob": `${72 + index * 10}px`,
          "--stack-top-desk": `${84 + index * 18}px`,
          zIndex: index + 1,
        } as React.CSSProperties
      }
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                scale: isDesktop ? smoothScale : mobileScale,
                z: 0,
                transformOrigin: "top center",
              }
        }
        className="relative will-change-transform [backface-visibility:hidden]"
      >
        <ScrollVelocitySkew maxSkew={1.5}>
          <motion.article
            ref={cardRef}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
            style={
              canUsePointerEffects
                ? {
                    transformPerspective: 1100,
                    rotateX,
                    rotateY,
                  }
                : undefined
            }
            className="group relative grid grid-cols-1 overflow-hidden rounded-2xl border border-emerald-400/25 bg-white shadow-lg transition-colors duration-300 dark:bg-[#0A1421] md:bg-white/88 md:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] md:backdrop-blur-md md:hover:border-emerald-400/60 md:hover:shadow-[0_0_32px_rgba(0,245,160,0.2)] dark:md:bg-[#0B1522]/80 lg:grid-cols-12"
          >
            {/* Image Side (7 cols on lg) */}
            <div className="min-w-0 border-b border-emerald-400/15 lg:col-span-7 lg:border-b-0 lg:border-r">
              <ParallaxProjectImage
                project={project}
                isDesktop={isDesktop}
                canUsePointerEffects={canUsePointerEffects}
                prefersReducedMotion={prefersReducedMotion}
                onOpenPreview={onOpenPreview}
              />
            </div>

              {/* Content Side (5 cols on lg) */}
              <div className="flex min-w-0 flex-col justify-between p-4 sm:p-6 lg:col-span-5 lg:p-7">
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-emerald-400/15 pb-3 sm:mb-4 sm:pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-accent">
                        {project.number}
                      </span>
                      <span className="h-3 w-px bg-emerald-400/20" />
                      <span className="font-mono text-xs text-muted">
                        {project.role}
                      </span>
                    </div>
                    {project.period && (
                      <span className="rounded-full border border-emerald-400/25 bg-surface-muted/70 px-2.5 py-0.5 font-mono text-[11px] text-accent-secondary">
                        {project.period}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold leading-snug tracking-tight text-ink sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:mt-2.5 sm:text-sm">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 space-y-4 sm:mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-emerald-400/20 bg-surface-muted/70 px-2.5 py-1 font-mono text-[11px] text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-emerald-400/15 pt-3.5 sm:pt-4">
                    <motion.button
                      type="button"
                      onClick={() => onOpenPreview(project.id)}
                      whileTap={{ scale: 0.93 }}
                      transition={TAP_SPRING}
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-medium text-muted transition-colors hover:text-accent"
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-accent-secondary" />
                      <span>Lihat Detail</span>
                    </motion.button>

                    <div className="flex items-center gap-2.5">
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileTap={{ scale: 0.93 }}
                          transition={TAP_SPRING}
                          className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00D9F5] px-4 py-2 font-mono text-xs font-bold text-[#050B14] shadow-[0_0_16px_rgba(0,245,160,0.28)] transition-opacity hover:opacity-90 sm:min-h-[36px] sm:py-1.5"
                        >
                          <span>Live Site</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </motion.a>
                      )}

                      {project.githubUrl && (
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileTap={{ scale: 0.93 }}
                          transition={TAP_SPRING}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-emerald-400/25 bg-surface-muted/70 px-4 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-cyan-400/55 sm:min-h-[36px] sm:py-1.5"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </motion.a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {!prefersReducedMotion && !isLast && (
                <motion.div
                  aria-hidden="true"
                  style={{ opacity: dimOpacity }}
                  className="pointer-events-none absolute inset-0 z-30 hidden rounded-2xl bg-[#050B14] md:block"
                />
              )}
            </motion.article>
          </ScrollVelocitySkew>
        </motion.div>
    </div>
  );
}

interface StickyStackContainerProps {
  projects: ProjectItem[];
  isDesktop: boolean;
  canUsePointerEffects: boolean;
  prefersReducedMotion: boolean;
  onOpenPreview: (projectId: string) => void;
}

function StickyStackContainer({
  projects,
  isDesktop,
  canUsePointerEffects,
  prefersReducedMotion,
  onOpenPreview,
}: StickyStackContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={containerRef}
      className="relative z-10 mx-auto max-w-4xl pb-6 md:pb-12"
    >
      {projects.map((project, index) => (
        <StackedProjectCard
          key={project.id}
          project={project}
          index={index}
          total={projects.length}
          scrollYProgress={scrollYProgress}
          isDesktop={isDesktop}
          canUsePointerEffects={canUsePointerEffects}
          prefersReducedMotion={prefersReducedMotion}
          onOpenPreview={onOpenPreview}
        />
      ))}
    </div>
  );
}

export function ProjectsSection() {
  const lenis = useLenis();
  const isFinePointer = useFinePointer();
  const isDesktop = useIsDesktop();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const canUsePointerEffects =
    isDesktop && isFinePointer && !prefersReducedMotion;

  const [activeFilter, setActiveFilter] = useState<FilterCategory>("Semua");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  const filteredProjects = PROJECTS_LIST.filter((p) =>
    matchesFilter(p, activeFilter)
  );

  const selectedIndex =
    selectedProjectId !== null
      ? PROJECTS_LIST.findIndex((p) => p.id === selectedProjectId)
      : -1;

  const selectedProject: ProjectItem | null =
    selectedIndex >= 0 ? PROJECTS_LIST[selectedIndex] : null;

  const closeModal = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedProjectId((prevId) => {
      if (!prevId) return null;
      const idx = PROJECTS_LIST.findIndex((p) => p.id === prevId);
      const nextIdx = (idx - 1 + PROJECTS_LIST.length) % PROJECTS_LIST.length;
      return PROJECTS_LIST[nextIdx].id;
    });
  }, []);

  const showNext = useCallback(() => {
    setSelectedProjectId((prevId) => {
      if (!prevId) return null;
      const idx = PROJECTS_LIST.findIndex((p) => p.id === prevId);
      const nextIdx = (idx + 1) % PROJECTS_LIST.length;
      return PROJECTS_LIST[nextIdx].id;
    });
  }, []);

  useEffect(() => {
    if (!selectedProjectId) {
      lenis?.start();
      document.body.style.overflow = "";
      return;
    }

    lenis?.stop();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      } else if (event.key === "ArrowLeft") {
        showPrev();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [selectedProjectId, lenis, closeModal, showPrev, showNext]);

  const filterBar = (
    <div
      role="tablist"
      aria-label="Filter kategori proyek"
      className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-emerald-400/20 bg-surface p-1.5 md:backdrop-blur-md"
    >
      {FILTER_OPTIONS.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <motion.button
            key={filter}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setActiveFilter(filter)}
            whileTap={{ scale: 0.93 }}
            transition={TAP_SPRING}
            className={`relative min-h-[40px] shrink-0 rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors sm:min-h-[34px] ${
              isActive
                ? "font-bold text-[#050B14]"
                : "text-muted hover:text-ink"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="activeFilter"
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00D9F5] shadow-[0_0_16px_rgba(0,245,160,0.35)]"
              />
            )}
            <span className="relative z-10">{filter}</span>
          </motion.button>
        );
      })}
    </div>
  );

  return (
    <section
      id="proyek"
      className="relative mx-auto max-w-6xl overflow-x-clip px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <FloatingDoodles variant="projects" />

      <KineticSplitHeading
        eyebrow="02 / Pengalaman Proyek"
        title={
          <>
            <HandDrawnUnderline>Proyek</HandDrawnUnderline> Pilihan
          </>
        }
        subtitle={`Sticky Stacking Showcase (${filteredProjects.length} Proyek) • Klik gambar untuk preview`}
        rightSlot={filterBar}
      />

      <StickyStackContainer
        key={activeFilter}
        projects={filteredProjects}
        isDesktop={isDesktop}
        canUsePointerEffects={canUsePointerEffects}
        prefersReducedMotion={prefersReducedMotion}
        onOpenPreview={(id) => setSelectedProjectId(id)}
      />

      {/* Neon Glass Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-emerald-400/35 bg-[#0B1522]/96 text-[#F1F5F9] shadow-[0_0_50px_rgba(0,245,160,0.2)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-2 border-b border-emerald-400/20 px-4 py-3 sm:px-7 sm:py-4">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <span className="shrink-0 font-mono text-xs font-semibold text-[#00F5A0]">
                    {selectedProject.number} / 0{PROJECTS_LIST.length}
                  </span>
                  <span className="h-3.5 w-px shrink-0 bg-emerald-400/20" />
                  <span className="truncate font-mono text-xs text-[#94A3B8]">
                    {selectedProject.role}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={showPrev}
                    aria-label="Proyek sebelumnya"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/25 bg-[#050B14] text-[#F1F5F9] transition-colors hover:border-cyan-400/60 sm:h-9 sm:w-9"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={showNext}
                    aria-label="Proyek berikutnya"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/25 bg-[#050B14] text-[#F1F5F9] transition-colors hover:border-cyan-400/60 sm:h-9 sm:w-9"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.06, rotate: 90 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 280, damping: 18 }}
                    onClick={closeModal}
                    aria-label="Tutup preview"
                    className="ml-1 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-[#00F5A0] to-[#00D9F5] text-[#050B14] shadow-[0_0_16px_rgba(0,245,160,0.4)] sm:h-10 sm:w-10"
                  >
                    <X className="h-5 w-5" />
                  </motion.button>
                </div>
              </div>

              <div className="overflow-y-auto">
                <div className="relative aspect-video w-full border-b border-emerald-400/20 bg-surface-muted">
                  <SafeImage
                    src={selectedProject.image}
                    alt={`Preview ${selectedProject.title}`}
                    fallbackTitle={selectedProject.title}
                    fallbackSubtitle={selectedProject.tech.join(" • ")}
                    fallbackIndex={selectedProject.number}
                    variant="project"
                    sizes="(max-width: 1024px) 95vw, 896px"
                  />
                </div>

                <div className="p-4 sm:p-7">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start sm:gap-5">
                    <div className="max-w-2xl">
                      <h3
                        id="lightbox-title"
                        className="text-lg font-bold tracking-tight text-[#F1F5F9] sm:text-2xl"
                      >
                        {selectedProject.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:mt-3 sm:text-base">
                        {selectedProject.description}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2.5">
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00D9F5] px-5 py-2 font-mono text-xs font-bold text-[#050B14] transition-opacity hover:opacity-90"
                        >
                          <span>Kunjungi Situs</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {selectedProject.githubUrl && (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-emerald-400/30 bg-[#050B14] px-5 py-2 font-mono text-xs font-medium text-[#F1F5F9] transition-colors hover:border-cyan-400/60"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>Repositori</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-emerald-400/15 pt-4 sm:mt-6 sm:pt-5">
                    {selectedProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-emerald-400/20 bg-[#050B14]/60 px-3 py-1 font-mono text-xs text-[#F1F5F9]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

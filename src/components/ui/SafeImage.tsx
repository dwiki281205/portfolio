"use client";

import Image from "next/image";
import { useState } from "react";
import { Layers, User } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  fallbackIndex?: string;
  variant?: "project" | "profile";
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  fallbackIndex,
  variant = "project",
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showFallback = !src || failedSrc === src;

  if (showFallback) {
    if (variant === "profile") {
      return (
        <div
          role="img"
          aria-label={alt}
          className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-surface-muted p-6 sm:p-8 editorial-grid"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span>PORTRAIT // 01</span>
            <span>00°56&prime;S 100°21&prime;E</span>
          </div>

          <div className="my-auto flex flex-col items-center justify-center py-6 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-md">
              <User className="h-8 w-8 stroke-[1.5]" />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
              Full-Stack Developer
            </p>
            <p className="mt-2 max-w-[16ch] text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              {fallbackTitle}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[11px] text-muted">
            <span>/images/profile.jpg</span>
            <span>READY</span>
          </div>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-surface-muted p-5 sm:p-7 editorial-grid"
      >
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <span className="inline-flex items-center gap-2">
            <Layers className="h-3.5 w-3.5" />
            <span>{fallbackIndex ? `CASE ${fallbackIndex}` : "PREVIEW"}</span>
          </span>
          <span>16:9</span>
        </div>

        <div className="my-auto py-3">
          <p className="text-lg font-semibold leading-snug tracking-tight text-ink sm:text-xl">
            {fallbackTitle}
          </p>
          {fallbackSubtitle && (
            <p className="mt-2 font-mono text-xs text-muted">
              {fallbackSubtitle}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[11px] text-muted">
          <span className="truncate">{src}</span>
          <span className="shrink-0 pl-2 uppercase">Preview</span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      onError={() => setFailedSrc(src)}
      className={`object-cover ${className}`}
    />
  );
}

"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger delay in ms (capped cleanly at 450ms). */
  delayMs?: number;
  /** Intersection threshold (defaults to 0.05; auto-clamped to <=0.03 when taller than 70% of viewport). */
  threshold?: number;
  /** Semantic wrapper element to preserve valid HTML hierarchy (e.g. `li` inside `ol`). */
  as?: "div" | "li" | "article";
  /** Immediately reveal with zero delay when `window.location.hash` starts with this prefix. */
  revealOnHashPrefix?: string;
}

function escapeHashId(id: string): string {
  if (typeof CSS !== "undefined" && typeof CSS.escape === "function") {
    return CSS.escape(id);
  }
  return id.replace(/([^\w-])/g, "\\$1");
}

function getHashId(): string {
  const raw = window.location.hash.slice(1);
  if (!raw) {
    return "";
  }
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/**
 * Progressive-enhancement scroll reveal driven by native `IntersectionObserver`.
 * - Renders readable (`data-reveal="idle"`) during SSR and above the fold on mount.
 * - Keeps below-the-fold sections hidden until scrolled into the reading field (no mount auto-reveal timer).
 * - Immediately reveals targeted URL hash sections (`#id`, ancestor, descendant, or `revealOnHashPrefix`).
 * - Updates `dataset.reveal` directly via ref to avoid hydration drift and extra renders.
 * - Honors `prefers-reduced-motion: reduce`, height-aware thresholds, fast jumps, and bottom-of-document bounds.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  threshold = 0.05,
  as = "div",
  revealOnHashPrefix,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement & HTMLLIElement & HTMLElement>(null);
  const safeDelay = Math.min(450, Math.max(0, delayMs));

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }

    let observer: IntersectionObserver | null = null;
    let isRevealed = false;

    function matchesHashTarget(): boolean {
      if (!el || !window.location.hash) {
        return false;
      }
      if (
        revealOnHashPrefix &&
        window.location.hash.startsWith(revealOnHashPrefix)
      ) {
        return true;
      }
      const hashId = getHashId();
      if (!hashId) {
        return false;
      }
      if (el.id === hashId) {
        return true;
      }
      const escaped = escapeHashId(hashId);
      const selector = `#${escaped}`;
      try {
        return Boolean(el.closest(selector) || el.querySelector(selector));
      } catch {
        return false;
      }
    }

    function cleanupListeners() {
      observer?.disconnect();
      observer = null;
      window.removeEventListener("scroll", handleViewportSafetyCheck);
      window.removeEventListener("resize", handleViewportSafetyCheck);
      window.removeEventListener("hashchange", handleHashChange);
    }

    function revealNow(instant = false) {
      if (!el || isRevealed) {
        return;
      }
      isRevealed = true;
      if (instant) {
        el.style.setProperty("--reveal-delay", "0ms");
        el.style.transition = "none";
      }
      el.dataset.reveal = "visible";
      cleanupListeners();
    }

    function handleHashChange() {
      if (matchesHashTarget()) {
        revealNow(true);
      }
    }

    function handleViewportSafetyCheck() {
      if (!el || isRevealed || el.dataset.reveal !== "hidden") {
        return;
      }
      const nextRect = el.getBoundingClientRect();
      const jumpedPast = nextRect.bottom < 0;
      const atDocumentBottom =
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 24 &&
        nextRect.top < window.innerHeight;

      if (jumpedPast || atDocumentBottom) {
        revealNow(jumpedPast);
      }
    }

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      el.dataset.reveal = "idle";
      return;
    }

    if (matchesHashTarget()) {
      revealNow(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      el.dataset.reveal = "idle";
      return;
    }

    const effectiveThreshold =
      rect.height > window.innerHeight * 0.7
        ? Math.min(threshold, 0.03)
        : threshold;

    el.dataset.reveal = "hidden";

    observer = new IntersectionObserver(
      (entries) => {
        if (
          entries.some(
            (entry) => entry.isIntersecting || entry.boundingClientRect.top < 0,
          )
        ) {
          revealNow(false);
        }
      },
      { threshold: effectiveThreshold, rootMargin: "0px 0px -4% 0px" },
    );

    observer.observe(el);
    window.addEventListener("scroll", handleViewportSafetyCheck, {
      passive: true,
    });
    window.addEventListener("resize", handleViewportSafetyCheck, {
      passive: true,
    });
    window.addEventListener("hashchange", handleHashChange);

    return cleanupListeners;
  }, [revealOnHashPrefix, threshold]);

  const style = { "--reveal-delay": `${safeDelay}ms` } as CSSProperties;
  const Tag = as;

  return (
    <Tag
      ref={ref}
      data-reveal="idle"
      style={style}
      className={className || undefined}
    >
      {children}
    </Tag>
  );
}

"use client";

import type { ReactNode } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

export type TextScale = "sm" | "md" | "lg" | "xl";

interface AccessibilityPrefs {
  textScale: TextScale;
  highContrast: boolean;
}

const STORAGE_KEY = "meridian-a11y-prefs-v1";

const TEXT_SCALE_ORDER: readonly TextScale[] = ["sm", "md", "lg", "xl"];

const TEXT_SCALE_LABELS: Record<TextScale, string> = {
  sm: "94%",
  md: "100%",
  lg: "112.5%",
  xl: "125%",
};

const DEFAULT_PREFS: AccessibilityPrefs = {
  textScale: "md",
  highContrast: false,
};

let cachedRaw: string | null = null;
let cachedSnapshot: AccessibilityPrefs = DEFAULT_PREFS;
const listeners = new Set<() => void>();

function isValidTextScale(value: unknown): value is TextScale {
  return (
    value === "sm" || value === "md" || value === "lg" || value === "xl"
  );
}

function parsePrefs(raw: string): AccessibilityPrefs {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      return DEFAULT_PREFS;
    }
    const candidate = parsed as Partial<AccessibilityPrefs>;
    const textScale = isValidTextScale(candidate.textScale)
      ? candidate.textScale
      : "md";
    const highContrast =
      typeof candidate.highContrast === "boolean"
        ? candidate.highContrast
        : false;

    if (textScale === "md" && !highContrast) {
      return DEFAULT_PREFS;
    }
    return { textScale, highContrast };
  } catch {
    return DEFAULT_PREFS;
  }
}

function getSnapshot(): AccessibilityPrefs {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      cachedRaw = null;
      cachedSnapshot = DEFAULT_PREFS;
      return DEFAULT_PREFS;
    }
    if (raw === cachedRaw) {
      return cachedSnapshot;
    }
    const next = parsePrefs(raw);
    cachedRaw = raw;
    cachedSnapshot = next;
    return next;
  } catch {
    return cachedSnapshot;
  }
}

function getServerSnapshot(): AccessibilityPrefs {
  return DEFAULT_PREFS;
}

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);

  function handleStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY || event.key === null) {
      cachedRaw = null;
      emitChange();
    }
  }

  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function writePrefs(next: AccessibilityPrefs) {
  const normalized =
    next.textScale === "md" && !next.highContrast ? DEFAULT_PREFS : next;
  const serialized = JSON.stringify(normalized);
  cachedRaw = serialized;
  cachedSnapshot = normalized;
  try {
    if (normalized === DEFAULT_PREFS) {
      window.localStorage.removeItem(STORAGE_KEY);
      cachedRaw = null;
    } else {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    }
  } catch {
    // Keep in-memory state active when storage is restricted (e.g. strict private browsing).
  }
  emitChange();
}

export interface AccessibilityContextValue {
  textScale: TextScale;
  textScalePercent: string;
  canDecrease: boolean;
  canIncrease: boolean;
  highContrast: boolean;
  isDefault: boolean;
  decreaseText: () => void;
  resetText: () => void;
  increaseText: () => void;
  toggleHighContrast: () => void;
  resetAll: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(
  null,
);

/**
 * Shared IS 17802 display preferences provider using `useSyncExternalStore`
 * for zero hydration warnings, cached snapshots, and cross-tab persistence.
 */
export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const prefs = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const root = document.documentElement;
    if (prefs.textScale === "md") {
      delete root.dataset.textScale;
    } else {
      root.dataset.textScale = prefs.textScale;
    }
    if (prefs.highContrast) {
      root.dataset.contrast = "high";
    } else {
      delete root.dataset.contrast;
    }
  }, [prefs.textScale, prefs.highContrast]);

  const currentIndex = TEXT_SCALE_ORDER.indexOf(prefs.textScale);
  const canDecrease = currentIndex > 0;
  const canIncrease = currentIndex < TEXT_SCALE_ORDER.length - 1;
  const isDefault = prefs.textScale === "md" && !prefs.highContrast;

  const decreaseText = useCallback(() => {
    const idx = TEXT_SCALE_ORDER.indexOf(cachedSnapshot.textScale);
    if (idx <= 0) {
      return;
    }
    const nextScale = TEXT_SCALE_ORDER[idx - 1];
    writePrefs({ ...cachedSnapshot, textScale: nextScale });
    setAnnouncement(`Text size set to ${TEXT_SCALE_LABELS[nextScale]}`);
  }, []);

  const resetText = useCallback(() => {
    writePrefs({ ...cachedSnapshot, textScale: "md" });
    setAnnouncement("Text size reset to 100%");
  }, []);

  const increaseText = useCallback(() => {
    const idx = TEXT_SCALE_ORDER.indexOf(cachedSnapshot.textScale);
    if (idx < 0 || idx >= TEXT_SCALE_ORDER.length - 1) {
      return;
    }
    const nextScale = TEXT_SCALE_ORDER[idx + 1];
    writePrefs({ ...cachedSnapshot, textScale: nextScale });
    setAnnouncement(`Text size set to ${TEXT_SCALE_LABELS[nextScale]}`);
  }, []);

  const toggleHighContrast = useCallback(() => {
    const nextContrast = !cachedSnapshot.highContrast;
    writePrefs({ ...cachedSnapshot, highContrast: nextContrast });
    setAnnouncement(
      nextContrast
        ? "High contrast mode enabled"
        : "High contrast mode disabled",
    );
  }, []);

  const resetAll = useCallback(() => {
    writePrefs(DEFAULT_PREFS);
    setAnnouncement("Display preferences reset to defaults");
  }, []);

  const value = useMemo<AccessibilityContextValue>(
    () => ({
      textScale: prefs.textScale,
      textScalePercent: TEXT_SCALE_LABELS[prefs.textScale],
      canDecrease,
      canIncrease,
      highContrast: prefs.highContrast,
      isDefault,
      decreaseText,
      resetText,
      increaseText,
      toggleHighContrast,
      resetAll,
    }),
    [
      prefs.textScale,
      prefs.highContrast,
      canDecrease,
      canIncrease,
      isDefault,
      decreaseText,
      resetText,
      increaseText,
      toggleHighContrast,
      resetAll,
    ],
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
      {/* Single centralized polite live region shared by floating toolbar and /accessibility inline card */}
      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>
    </AccessibilityContext.Provider>
  );
}

export function useAccessibilityPrefs(): AccessibilityContextValue {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error(
      "useAccessibilityPrefs must be used inside AccessibilityProvider.",
    );
  }
  return ctx;
}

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
import {
  enTranslations,
  type SiteLanguage,
  type SiteTranslationDictionary,
} from "@/data/translations";

const STORAGE_KEY = "meridian-lang-v1";
const DEFAULT_LANG: SiteLanguage = "en";

let cachedRaw: string | null = null;
let cachedLang: SiteLanguage = DEFAULT_LANG;
let cachedHiDict: SiteTranslationDictionary | null = null;
let hiLoadPromise: Promise<SiteTranslationDictionary> | null = null;
const listeners = new Set<() => void>();

function normalizeLang(raw: string | null): SiteLanguage {
  return raw === "hi" ? "hi" : "en";
}

function loadHindiDictionary(): Promise<SiteTranslationDictionary> {
  if (cachedHiDict) {
    return Promise.resolve(cachedHiDict);
  }
  if (!hiLoadPromise) {
    hiLoadPromise = import("@/data/translations.hi").then((mod) => {
      cachedHiDict = mod.hiTranslations;
      return mod.hiTranslations;
    });
  }
  return hiLoadPromise;
}

function getSnapshot(): SiteLanguage {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      cachedRaw = null;
      cachedLang = DEFAULT_LANG;
      return DEFAULT_LANG;
    }
    if (raw === cachedRaw) {
      return cachedLang;
    }
    const next = normalizeLang(raw);
    cachedRaw = raw;
    cachedLang = next;
    return next;
  } catch {
    return cachedLang;
  }
}

function getServerSnapshot(): SiteLanguage {
  return DEFAULT_LANG;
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

function writeLang(next: SiteLanguage) {
  cachedRaw = next;
  cachedLang = next;
  try {
    if (next === DEFAULT_LANG) {
      window.localStorage.removeItem(STORAGE_KEY);
      cachedRaw = null;
    } else {
      window.localStorage.setItem(STORAGE_KEY, next);
    }
  } catch {
    // Keep in-memory state active when storage is restricted.
  }
  emitChange();
}

export interface LanguageContextValue {
  lang: SiteLanguage;
  isHindi: boolean;
  t: SiteTranslationDictionary;
  setLang: (next: SiteLanguage) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Shared EN/HI language provider using `useSyncExternalStore` with a cached snapshot
 * for zero hydration warnings, lazy-loaded Hindi dictionary, cross-tab persistence,
 * and synchronized `<html lang>` updates.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const preferredLang = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [hiDict, setHiDict] = useState<SiteTranslationDictionary | null>(
    () => cachedHiDict,
  );
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    if (preferredLang !== "hi" || hiDict) {
      return;
    }
    let active = true;
    void loadHindiDictionary().then((dict) => {
      if (active) {
        setHiDict(dict);
      }
    });
    return () => {
      active = false;
    };
  }, [preferredLang, hiDict]);

  const activeLang: SiteLanguage =
    preferredLang === "hi" && hiDict ? "hi" : "en";
  const t = activeLang === "hi" && hiDict ? hiDict : enTranslations;

  useEffect(() => {
    document.documentElement.lang = activeLang;
  }, [activeLang]);

  const setLang = useCallback((next: SiteLanguage) => {
    if (next === "hi") {
      void loadHindiDictionary().then((dict) => {
        setHiDict(dict);
        if (cachedLang === "hi") {
          return;
        }
        writeLang("hi");
        // Announce in the newly active language so screen-reader voices match `<html lang>`.
        setAnnouncement("भाषा हिंदी में बदली गई");
      });
      return;
    }
    if (cachedLang === "en") {
      return;
    }
    writeLang("en");
    setAnnouncement("Language switched to English");
  }, []);

  const toggleLang = useCallback(() => {
    setLang(cachedLang === "en" ? "hi" : "en");
  }, [setLang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang: activeLang,
      isHindi: activeLang === "hi",
      t,
      setLang,
      toggleLang,
    }),
    [activeLang, t, setLang, toggleLang],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
      {/* Single centralized polite live region matching the newly selected language */}
      <div role="status" aria-live="polite" lang={activeLang} className="sr-only">
        {announcement}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside LanguageProvider.");
  }
  return ctx;
}

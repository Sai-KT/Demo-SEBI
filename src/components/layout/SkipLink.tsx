"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";

/** First focusable DOM element enabling keyboard users to bypass navigation chrome without layout shift. */
export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a
      href="#main-content"
      className="no-print pointer-events-none fixed top-3 left-3 z-50 -translate-y-[200%] rounded-md bg-[#0F2942] px-4 py-2.5 text-sm font-medium text-white opacity-0 shadow-md transition-transform duration-150 ease-out focus:pointer-events-auto focus:translate-y-0 focus:opacity-100 focus:ring-2 focus:ring-blue-300 focus:outline-none motion-reduce:transition-none"
    >
      {t.skipToMain}
    </a>
  );
}

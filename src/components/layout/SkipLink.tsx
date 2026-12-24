"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { translations } from "@/data/translations";

/** First focusable DOM element enabling keyboard users to bypass navigation chrome. */
export function SkipLink() {
  const { lang } = useLanguage();
  return (
    <a
      href="#main-content"
      className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#0F2942] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:ring-2 focus:ring-blue-300 focus:outline-none"
    >
      {translations[lang].skipToMain}
    </a>
  );
}

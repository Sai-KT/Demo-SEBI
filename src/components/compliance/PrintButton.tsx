"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { PrintLabelKey } from "@/data/translations";
import { translations } from "@/data/translations";

export interface PrintButtonProps {
  label?: string;
  i18nKey?: PrintLabelKey;
  className?: string;
}

/** Secondary action button triggering browser print / clean PDF save (`no-print`). */
export function PrintButton({
  label = "Print / Save Clean Copy",
  i18nKey,
  className = "",
}: PrintButtonProps) {
  const { lang, isHindi } = useLanguage();
  const resolvedLabel =
    isHindi && i18nKey ? translations[lang].printLabels[i18nKey] : label;

  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`no-print inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none ${className}`.trim()}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        className="h-4 w-4 shrink-0"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.25 6.25V3.75h7.5v2.5M6.25 14.5H4.5a1.5 1.5 0 0 1-1.5-1.5V8.75a1.5 1.5 0 0 1 1.5-1.5h11a1.5 1.5 0 0 1 1.5 1.5V13a1.5 1.5 0 0 1-1.5 1.5h-1.75M6.25 11.75h7.5v4.5h-7.5v-4.5Z"
        />
      </svg>
      <span>{resolvedLabel}</span>
    </button>
  );
}

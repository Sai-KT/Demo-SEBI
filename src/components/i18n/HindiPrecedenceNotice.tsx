"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";

/** Warm-slate hairline legal-precedence strip rendered only when Hindi UI is active. */
export function HindiPrecedenceNotice() {
  const { isHindi, t } = useLanguage();

  if (!isHindi) {
    return null;
  }

  return (
    <div
      role="note"
      className="print-avoid-break border-b border-slate-200 bg-[#FAF9F6] print:border-slate-300 print:bg-white"
    >
      <div className="mx-auto flex max-w-6xl items-start gap-2.5 px-4 py-3 text-xs leading-relaxed text-slate-800 sm:px-6 sm:text-sm lg:px-8">
        <span
          aria-hidden="true"
          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D] print:bg-slate-500"
        />
        <p className="max-w-[75ch]">{t.precedenceNotice}</p>
      </div>
    </div>
  );
}

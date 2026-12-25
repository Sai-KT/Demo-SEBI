"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { clientConfig } from "@/config/clientConfig";
import { translations } from "@/data/translations";

/**
 * High-contrast preview notice shown across all routes when `isDemoMode` is true.
 * Renders nothing in live client deployments (`isDemoMode: false`).
 */
export function DemoBanner() {
  const { isHindi } = useLanguage();

  if (!clientConfig.isDemoMode) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={isHindi ? "टेम्पलेट पूर्वावलोकन सूचना" : "Template preview notice"}
      className="no-print border-b border-amber-300 bg-[#FEF3C7] text-[#78350F]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-1.5 text-center text-xs leading-5 font-medium tracking-[0.01em] sm:px-6 lg:px-8">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#78350F]"
        />
        <span>
          {isHindi ? translations.hi.demoBannerText : clientConfig.demoBannerText}
        </span>
      </div>
    </div>
  );
}

"use client";

import type { CSSProperties, ReactNode } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { PageHeaderKey } from "@/data/translations";
import { translations } from "@/data/translations";

export interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  metaSlot?: ReactNode;
  narrow?: boolean;
  /** Optional key resolving translated eyebrow, title, and description when Hindi mode is active. */
  i18nKey?: PageHeaderKey;
}

/** Standard editorial header for internal compliance routes (renders the single page `<h1>`). */
export function PageHeader({
  eyebrow,
  title,
  description,
  metaSlot,
  narrow = false,
  i18nKey,
}: PageHeaderProps) {
  const { lang, isHindi } = useLanguage();
  const localized = isHindi && i18nKey ? translations[lang].pageHeaders[i18nKey] : null;
  const resolvedEyebrow = localized?.eyebrow ?? eyebrow;
  const resolvedTitle = localized?.title ?? title;
  const resolvedDescription = localized?.description ?? description;
  const containerWidth = narrow ? "max-w-4xl" : "max-w-6xl";

  return (
    <div className="border-b border-slate-300 bg-[#FAF9F6] print:border-slate-300 print:bg-white">
      <div
        className={`mx-auto px-4 py-10 sm:px-6 sm:py-12 lg:px-8 ${containerWidth}`}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            {resolvedEyebrow ? (
              <p
                className="editorial-fade-up mb-3 flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#1D4ED8] uppercase print:text-slate-700"
                style={{ "--enter-delay": "0ms" } as CSSProperties}
              >
                <span
                  aria-hidden="true"
                  className="editorial-brass-draw h-0.5 w-8 shrink-0 bg-[#B58D3D] print:bg-slate-400"
                />
                <span>{resolvedEyebrow}</span>
              </p>
            ) : null}
            <h1
              className="editorial-fade-up font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
              style={{ "--enter-delay": "160ms" } as CSSProperties}
            >
              {resolvedTitle}
            </h1>
            {resolvedDescription ? (
              <p
                className="editorial-fade-up mt-3 max-w-2xl text-base leading-7 text-slate-700"
                style={{ "--enter-delay": "300ms" } as CSSProperties}
              >
                {resolvedDescription}
              </p>
            ) : null}
          </div>
          {metaSlot ? (
            <div
              className="editorial-fade-up shrink-0"
              style={{ "--enter-delay": "300ms" } as CSSProperties}
            >
              {metaSlot}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

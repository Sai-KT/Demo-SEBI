"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type {
  ResearchBrief,
  ResearchBriefCategory,
} from "@/data/researchBriefs";
import { translations } from "@/data/translations";

export interface ResearchBriefsIndexProps {
  briefs: readonly ResearchBrief[];
}

type FilterOption = "All Briefs" | ResearchBriefCategory;

const FILTER_OPTIONS: readonly FilterOption[] = [
  "All Briefs",
  "Financial Forensics",
  "Governance Framework",
  "Sector Methodology",
];

/** Filterable institutional archive of public educational research & methodology briefs. */
export function ResearchBriefsIndex({ briefs }: ResearchBriefsIndexProps) {
  const { lang } = useLanguage();
  const r = translations[lang].research;

  const [selectedCategory, setSelectedCategory] =
    useState<FilterOption>("All Briefs");

  const filteredBriefs =
    selectedCategory === "All Briefs"
      ? briefs
      : briefs.filter((brief) => brief.category === selectedCategory);

  function getOptionLabel(option: FilterOption): string {
    return option === "All Briefs" ? r.allBriefs : r.categories[option];
  }

  return (
    <div className="space-y-8">
      {/* Category Filter Strip (screen-only) */}
      <div className="no-print flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label={
            lang === "hi"
              ? "श्रेणी के अनुसार कार्यप्रणाली संक्षेप फ़िल्टर करें"
              : "Filter methodology briefs by category"
          }
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = selectedCategory === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(option)}
                className={`inline-flex min-h-[44px] items-center rounded-md border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none sm:text-sm ${
                  isSelected
                    ? "border-[#0F2942] bg-[#0F2942] text-white hover:bg-[#163A5C]"
                    : "border-border-strong bg-white text-[#0F2942] hover:bg-slate-50"
                }`}
              >
                {getOptionLabel(option)}
              </button>
            );
          })}
        </div>

        <p
          role="status"
          aria-live="polite"
          className="shrink-0 font-mono text-xs text-slate-600 tabular-nums"
        >
          {r.showingPrefix} {filteredBriefs.length} {r.ofWord} {briefs.length}{" "}
          {r.briefsSuffix}
        </p>
      </div>

      {/* Editorial Tear-Sheet Cards */}
      {filteredBriefs.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-[#FAF9F6] p-8 text-center text-sm text-slate-700">
          {r.emptyState}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {filteredBriefs.map((brief) => (
            <article
              key={brief.slug}
              className="paper-elevation print-avoid-break group flex flex-col justify-between overflow-hidden rounded-lg border border-slate-200 border-t-2 border-t-[#0F2942] bg-white p-6 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md print:border-t-slate-900 print:hover:translate-y-0 print:hover:shadow-none"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <span className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] text-[#0F2942] tabular-nums uppercase print:text-slate-900">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D] print:bg-slate-500"
                    />
                    <span>{brief.code}</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-600">
                    {r.categories[brief.category]}
                  </span>
                </div>

                <h2
                  lang="en"
                  className="mt-4 font-serif text-xl font-semibold leading-snug tracking-tight text-slate-900"
                >
                  <Link
                    href={`/research/${brief.slug}`}
                    className="rounded-sm hover:text-[#0F2942] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    {brief.title}
                  </Link>
                </h2>

                <p lang="en" className="mt-3 text-sm leading-6 text-slate-700">
                  {brief.abstract}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <p
                  lang="en"
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-slate-600 tabular-nums"
                >
                  <span>{brief.publishedLabel}</span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span>{brief.readTimeLabel}</span>
                </p>

                <Link
                  href={`/research/${brief.slug}`}
                  aria-label={`${r.readBrief}: ${brief.title}`}
                  className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-sm text-sm font-semibold text-blue-700 underline underline-offset-4 transition-colors duration-150 ease-out hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <span>{r.readBrief}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.6}
                    className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8h10m0 0-3.5-3.5M13 8l-3.5 3.5"
                    />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { SampleReportTabs } from "@/components/home/SampleReportTabs";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { clientConfig } from "@/config/clientConfig";
import { translations } from "@/data/translations";

/** Concise layered institutional research specimen with interactive cover/appendix tabs. */
export function SampleReportPreview() {
  const { lang } = useLanguage();
  const s = translations[lang].home.sampleReport;
  const { brand } = clientConfig;

  return (
    <section
      aria-labelledby="report-anatomy-heading"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <ScrollReveal delayMs={0} className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] text-slate-600 uppercase">
            <span
              aria-hidden="true"
              className="h-0.5 w-6 bg-[#B58D3D] print:bg-slate-400"
            />
            <span>{s.eyebrow}</span>
            <span
              aria-hidden="true"
              className="h-0.5 w-6 bg-[#B58D3D] print:bg-slate-400"
            />
          </p>
          <h2
            id="report-anatomy-heading"
            className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          >
            {s.heading}
          </h2>
        </ScrollReveal>

        {/* Layered Specimen Wrapper */}
        <ScrollReveal
          delayMs={120}
          threshold={0.05}
          className="relative mx-auto mt-10 max-w-4xl sm:pr-3 sm:pb-3"
        >
          <div
            aria-hidden="true"
            className="specimen-backsheet no-print pointer-events-none absolute top-3 right-0 bottom-0 left-3 hidden rounded-lg border border-slate-300 bg-[#FAF9F6] sm:block"
          />

          <div className="paper-elevation print-avoid-break relative z-10 overflow-hidden rounded-lg border border-slate-300 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-b-[#B58D3D] bg-[#0F2942] px-6 py-4 text-white sm:px-7 print:border-b print:border-b-slate-300 print:bg-white print:text-slate-900">
              <div className="min-w-0">
                <p
                  lang="en"
                  className="font-serif text-base font-semibold text-white print:text-slate-900"
                >
                  {brand.tradeName}
                </p>
                <p className="font-mono text-xs text-slate-200 tabular-nums print:text-slate-700">
                  {brand.sebiRegNo}
                </p>
              </div>
              <StatusBadge variant="demo" className="whitespace-normal">
                {s.badge}
              </StatusBadge>
            </div>

            <div className="flex flex-col gap-2 border-b border-slate-200 bg-[#FAF9F6] px-6 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:px-7 print:bg-white">
              <p className="font-serif text-lg font-semibold break-words text-slate-900 sm:text-xl">
                {s.sampleCompany}
              </p>
              <p className="shrink-0 font-mono text-xs tracking-[0.04em] text-slate-600">
                {s.sectorLine}
              </p>
            </div>

            <SampleReportTabs />

            <div className="border-t border-slate-200 bg-[#FAF9F6] px-6 py-3.5 text-sm leading-6 text-slate-700 sm:px-7 print:bg-white">
              {s.footerNote}
            </div>
          </div>
        </ScrollReveal>

        <div className="no-print mt-8 text-center">
          <Link
            href="/research"
            className="group inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm text-sm font-semibold text-blue-700 underline underline-offset-4 transition-colors duration-150 ease-out hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <span>{s.exploreBriefs}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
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
      </div>
    </section>
  );
}

import Link from "next/link";
import { SampleReportTabs } from "@/components/home/SampleReportTabs";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { clientConfig } from "@/config/clientConfig";

/** Concise layered institutional research specimen with interactive cover/appendix tabs. */
export function SampleReportPreview() {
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
            <span>Report Anatomy</span>
            <span
              aria-hidden="true"
              className="h-0.5 w-6 bg-[#B58D3D] print:bg-slate-400"
            />
          </p>
          <h2
            id="report-anatomy-heading"
            className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          >
            Illustrative Research Report Format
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
            className="specimen-backsheet no-print pointer-events-none absolute top-3 right-0 bottom-0 left-3 hidden rounded-lg border border-slate-300/80 bg-[#FAF9F6] sm:block"
          />

          <div className="paper-elevation print-avoid-break relative z-10 overflow-hidden rounded-lg border border-slate-300 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-b-[#B58D3D] bg-[#0F2942] px-6 py-3.5 text-white print:border-b print:border-b-slate-300 print:bg-white print:text-slate-900">
              <div className="min-w-0">
                <p className="font-serif text-base font-semibold text-white print:text-slate-900">
                  {brand.tradeName}
                </p>
                <p className="font-mono text-xs text-slate-200 tabular-nums print:text-slate-700">
                  {brand.sebiRegNo}
                </p>
              </div>
              <StatusBadge variant="demo" className="whitespace-normal">
                Illustrative Format — Not a Recommendation
              </StatusBadge>
            </div>

            <div className="flex flex-col gap-3 border-b border-slate-200 bg-[#FAF9F6] px-6 py-4 sm:flex-row sm:items-baseline sm:justify-between print:bg-white">
              <p className="font-serif text-lg font-semibold break-words text-slate-900">
                Sample Industrial Components Ltd. (Fictional)
              </p>
              <p className="shrink-0 font-mono text-xs text-slate-600">
                Capital Goods · Coverage Format
              </p>
            </div>

            <SampleReportTabs />

            <div className="border-t border-slate-200 bg-[#FAF9F6] px-6 py-3 text-sm text-slate-700 print:bg-white">
              Structural preview only — not a buy, sell, or hold recommendation.
            </div>
          </div>
        </ScrollReveal>

        <div className="no-print mt-8 text-center">
          <Link
            href="/research"
            className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-sm text-sm font-semibold text-blue-700 underline underline-offset-4 transition-colors duration-150 ease-out hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <span>Explore Public Methodology Briefs</span>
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
      </div>
    </section>
  );
}

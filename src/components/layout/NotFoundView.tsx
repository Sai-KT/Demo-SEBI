"use client";

import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";

/** Calm bilingual 404 recovery view with direct links to Home, Research, and Channel Verifier. */
export function NotFoundView() {
  const { t } = useLanguage();
  const n = t.notFound;

  return (
    <section className="bg-[#FAF9F6] py-16 sm:py-24 print:bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="paper-elevation overflow-hidden rounded-b-lg border border-slate-300 border-t-2 border-t-[#0F2942] bg-white p-8 sm:p-12 print:border-t-slate-900 print:shadow-none">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#0F2942] uppercase">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D]"
            />
            <span>{n.codeLabel}</span>
          </p>

          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {n.title}
          </h1>

          <p className="mt-4 max-w-[60ch] text-base leading-7 text-slate-700">
            {n.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors duration-150 ease-out hover:bg-[#163A5C] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              {n.homeCta}
            </Link>
            <Link
              href="/research"
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 ease-out hover:border-[#0F2942] hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              {n.researchCta}
            </Link>
            <Link
              href="/contact#channel-verifier"
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 ease-out hover:border-[#0F2942] hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              {n.verifierCta}
            </Link>
          </div>

          <p className="mt-8 max-w-[60ch] border-t border-slate-200 pt-5 text-sm leading-6 text-slate-600">
            {n.helpNote}
          </p>
        </div>
      </div>
    </section>
  );
}

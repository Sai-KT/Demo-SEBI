import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PrintButton } from "@/components/compliance/PrintButton";
import { EnglishContentRegion } from "@/components/i18n/EnglishContentRegion";
import { HindiPrecedenceNotice } from "@/components/i18n/HindiPrecedenceNotice";
import { T } from "@/components/i18n/TranslatedText";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { clientConfig } from "@/config/clientConfig";
import {
  getResearchBriefBySlug,
  RESEARCH_BRIEFS,
} from "@/data/researchBriefs";
import { sebiStaticTexts } from "@/data/sebiStaticTexts";

export function generateStaticParams(): Array<{ slug: string }> {
  return RESEARCH_BRIEFS.map((brief) => ({ slug: brief.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brief = getResearchBriefBySlug(slug);
  if (!brief) {
    return { title: "Methodology Brief Not Found" };
  }
  return {
    title: `${brief.code}: ${brief.title}`,
    description: brief.abstract,
  };
}

/** Server content resolving `params` inside `<Suspense>` for Next.js Cache Components compatibility. */
async function ResearchBriefContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brief = getResearchBriefBySlug(slug);

  if (!brief) {
    notFound();
  }

  const currentIndex = RESEARCH_BRIEFS.findIndex(
    (item) => item.slug === brief.slug,
  );
  const previousBrief =
    currentIndex > 0 ? RESEARCH_BRIEFS[currentIndex - 1] : null;
  const nextBrief =
    currentIndex >= 0 && currentIndex < RESEARCH_BRIEFS.length - 1
      ? RESEARCH_BRIEFS[currentIndex + 1]
      : null;

  return (
    <>
      <div className="no-print border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-1.5 sm:px-6 lg:px-8">
          <Link
            href="/research"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm text-sm font-medium text-blue-700 underline underline-offset-4 transition-colors duration-150 ease-out hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-4 w-4 shrink-0"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 8H3m0 0 3.5-3.5M3 8l3.5 3.5"
              />
            </svg>
            <span>
              <T en="All Methodology Briefs" hi="सभी कार्यप्रणाली संक्षेप" />
            </span>
          </Link>
        </div>
      </div>

      <PageHeader
        narrow={true}
        eyebrow={`${brief.code} · ${brief.category}`}
        title={brief.title}
        description={brief.abstract}
        metaSlot={<PrintButton i18nKey="briefPdf" label="Print / Save PDF" />}
      />
      <HindiPrecedenceNotice />

      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* 4-Item Hairline Metadata Strip */}
        <ScrollReveal>
          <dl className="paper-elevation print-avoid-break grid grid-cols-1 divide-y divide-slate-200 rounded-lg border border-slate-300 bg-[#FAF9F6] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 print:bg-white print:shadow-none">
            <div className="border-b border-slate-200 px-4 py-3.5 sm:border-r lg:border-b-0">
              <dt className="font-mono text-[11px] tracking-[0.12em] text-slate-600 uppercase">
                <T en="Document Code" hi="दस्तावेज़ कोड" />
              </dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-[#0F2942] tabular-nums print:text-slate-900">
                {brief.code}
              </dd>
            </div>
            <div className="border-b border-slate-200 px-4 py-3.5 lg:border-r lg:border-b-0">
              <dt className="font-mono text-[11px] tracking-[0.12em] text-slate-600 uppercase">
                <T en="Published" hi="प्रकाशित" />
              </dt>
              <dd lang="en" className="mt-0.5 text-sm font-medium text-slate-900">
                {brief.publishedLabel}
              </dd>
            </div>
            <div className="border-b border-slate-200 px-4 py-3.5 sm:border-r sm:border-b-0">
              <dt className="font-mono text-[11px] tracking-[0.12em] text-slate-600 uppercase">
                <T en="Reading Time" hi="पठन समय" />
              </dt>
              <dd lang="en" className="mt-0.5 text-sm font-medium text-slate-900">
                {brief.readTimeLabel}
              </dd>
            </div>
            <div className="px-4 py-3.5">
              <dt className="font-mono text-[11px] tracking-[0.12em] text-slate-600 uppercase">
                <T en="Classification" hi="वर्गीकरण" />
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-slate-900">
                <T
                  en="Educational Framework Only"
                  hi="केवल शैक्षणिक ढांचा"
                />
              </dd>
            </div>
          </dl>
        </ScrollReveal>

        {/* Reading Body */}
        <EnglishContentRegion className="mt-10 max-w-3xl space-y-10">
          {/* Key Framework Takeaways */}
          <ScrollReveal delayMs={60}>
            <section
              aria-labelledby="key-takeaways-heading"
              className="print-avoid-break rounded-r-lg border border-slate-300 border-l-4 border-l-[#0F2942] bg-[#FAF9F6] p-6 print:border-l-slate-900 print:bg-white"
            >
              <h2
                id="key-takeaways-heading"
                className="font-serif text-xl font-semibold tracking-tight text-slate-900"
              >
                Key Framework Takeaways
              </h2>
              <ul className="mt-4 max-w-prose list-disc space-y-2.5 pl-5 text-sm leading-6 text-slate-800 marker:text-[#0F2942] print:marker:text-slate-900">
                {brief.keyTakeaways.map((takeaway) => (
                  <li key={takeaway}>{takeaway}</li>
                ))}
              </ul>
            </section>
          </ScrollReveal>

          {/* Numbered Methodology Sections */}
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {brief.sections.map((section, index) => (
              <ScrollReveal key={section.id} delayMs={0}>
                <section
                  id={section.id}
                  className="print-avoid-break scroll-mt-24 py-8"
                >
                  <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#0F2942] tabular-nums print:text-slate-900">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D] print:bg-slate-500"
                    />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-900">
                    {section.heading}
                  </h2>

                  <div className="mt-4 max-w-prose space-y-4 text-base leading-7 text-slate-700">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {section.checklist && section.checklist.length > 0 ? (
                    <div className="mt-5 rounded-md border border-slate-200 bg-[#FAF9F6] p-5 print:bg-white">
                      <h3 className="font-mono text-xs font-semibold tracking-[0.12em] text-slate-700 uppercase">
                        Analyst Review Checklist
                      </h3>
                      <ul className="mt-3 max-w-prose space-y-2 text-sm leading-6 text-slate-800">
                        {section.checklist.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 16 16"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={1.5}
                              className="mt-1 h-4 w-4 shrink-0 text-[#0F2942] print:text-slate-900"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m3.25 8.25 3 3 6.5-6.75"
                              />
                            </svg>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </section>
              </ScrollReveal>
            ))}
          </div>

          {/* Mandatory Regulation 19 & Non-Advisory Disclosure Box */}
          <ScrollReveal>
            <section
              aria-labelledby="brief-disclosure-heading"
              className="print-avoid-break rounded-b-lg border border-slate-300 border-t-2 border-t-[#0F2942] bg-slate-50 p-6 print:border-t-slate-900 print:bg-white"
            >
              <h2
                id="brief-disclosure-heading"
                className="font-serif text-lg font-semibold text-slate-900"
              >
                Regulation 19 &amp; Non-Advisory Disclosure
              </h2>
              <div className="mt-3 max-w-prose space-y-2.5 text-sm leading-6 text-slate-700">
                <p>
                  Published by{" "}
                  <strong className="font-semibold text-slate-900">
                    {clientConfig.brand.tradeName}
                  </strong>{" "}
                  (SEBI Reg. No.:{" "}
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {clientConfig.brand.sebiRegNo}
                  </span>
                  ). {brief.scopeDisclaimer}
                </p>
                <p>{sebiStaticTexts.verbatimNoGuaranteeDisclaimer}</p>
                <p>{sebiStaticTexts.standardMarketRiskWarning}</p>
                <p className="no-print pt-1">
                  <Link
                    href="/disclosures"
                    className="inline-flex min-h-[44px] items-center rounded-sm font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    Read Full Regulatory Disclosures, Conflicts &amp; MITC
                  </Link>
                </p>
              </div>
            </section>
          </ScrollReveal>

          {/* Previous / Next Brief Navigation (screen-only) */}
          <nav
            aria-label="Methodology brief navigation"
            className="no-print flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-stretch sm:justify-between"
          >
            {previousBrief ? (
              <Link
                href={`/research/${previousBrief.slug}`}
                className="flex min-h-[44px] min-w-0 flex-1 flex-col justify-center rounded-lg border border-slate-300 bg-white px-5 py-4 text-left transition-colors duration-150 ease-out hover:border-[#0F2942] hover:bg-[#FAF9F6] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <span className="font-mono text-[11px] tracking-[0.12em] text-slate-600 uppercase">
                  ← Previous Brief ({previousBrief.code})
                </span>
                <span className="mt-1 font-serif text-base font-semibold break-words text-[#0F2942]">
                  {previousBrief.title}
                </span>
              </Link>
            ) : (
              <div className="hidden flex-1 sm:block" />
            )}

            {nextBrief ? (
              <Link
                href={`/research/${nextBrief.slug}`}
                className="flex min-h-[44px] min-w-0 flex-1 flex-col justify-center rounded-lg border border-slate-300 bg-white px-5 py-4 text-left transition-colors duration-150 ease-out hover:border-[#0F2942] hover:bg-[#FAF9F6] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none sm:text-right"
              >
                <span className="font-mono text-[11px] tracking-[0.12em] text-slate-600 uppercase">
                  Next Brief ({nextBrief.code}) →
                </span>
                <span className="mt-1 font-serif text-base font-semibold break-words text-[#0F2942]">
                  {nextBrief.title}
                </span>
              </Link>
            ) : (
              <div className="hidden flex-1 sm:block" />
            )}
          </nav>
        </EnglishContentRegion>
      </article>
    </>
  );
}

/** Dedicated print-ready tear-sheet reader for a single methodology brief. */
export default function ResearchBriefDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div
          aria-busy="true"
          className="mx-auto max-w-4xl px-4 py-16 text-sm text-slate-600 sm:px-6 lg:px-8"
        >
          Loading methodology brief…
        </div>
      }
    >
      <ResearchBriefContent params={params} />
    </Suspense>
  );
}

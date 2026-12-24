import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/compliance/PrintButton";
import { EnglishContentRegion } from "@/components/i18n/EnglishContentRegion";
import { HindiPrecedenceNotice } from "@/components/i18n/HindiPrecedenceNotice";
import { T } from "@/components/i18n/TranslatedText";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatutoryCallout } from "@/components/ui/StatutoryCallout";
import { clientConfig } from "@/config/clientConfig";
import { sebiStaticTexts } from "@/data/sebiStaticTexts";

export const metadata: Metadata = {
  title: "Investor Charter (Annexure D)",
  description: `SEBI Annexure D Investor Charter for Research Analysts published by ${clientConfig.brand.tradeName} (SEBI Reg. No.: ${clientConfig.brand.sebiRegNo}).`,
};

/** Print-ready semantic HTML rendering of the SEBI Annexure D Investor Charter. */
export default function InvestorCharterPage() {
  const { investorCharter } = sebiStaticTexts;

  return (
    <>
      <PageHeader
        i18nKey="investorCharter"
        narrow={true}
        eyebrow="SEBI Annexure D"
        title={investorCharter.title}
        description={`Investor Charter published pursuant to the SEBI Master Circular for Research Analysts by ${clientConfig.brand.tradeName} (SEBI Reg. No.: ${clientConfig.brand.sebiRegNo}).`}
        metaSlot={<PrintButton i18nKey="default" label="Print / Save Clean Copy" />}
      />
      <HindiPrecedenceNotice />

      <EnglishContentRegion className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <ScrollReveal>
          <StatutoryCallout variant="default">
            <p>{investorCharter.sourceNotice}</p>
          </StatutoryCallout>
        </ScrollReveal>

        {/* Dynamic Swiss Numbered Index Grid (supports any section count with no empty grey slab) */}
        <ScrollReveal delayMs={90}>
          <nav
            aria-label="Investor Charter sections"
            className="no-print mt-8"
          >
            <p className="mb-3 font-mono text-xs tracking-[0.14em] text-slate-600 uppercase">
              <T en="Contents — Jump to Section" hi="विषय-सूची — अनुभाग पर जाएँ" />
            </p>
            <ol className="grid grid-cols-1 border-t border-l border-slate-200 sm:grid-cols-2 lg:grid-cols-3">
              {investorCharter.sections.map((section, index) => (
                <li
                  key={section.id}
                  className="border-r border-b border-slate-200 bg-[#FAF9F6]"
                >
                  <a
                    href={`#${section.id}`}
                    className="group flex h-full min-h-[76px] flex-col justify-center gap-1 px-4 py-3 transition-colors duration-150 ease-out hover:bg-white focus-visible:relative focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:outline-none focus-visible:ring-inset"
                  >
                    <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0F2942] tabular-nums">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D]"
                      />
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </span>
                    <span className="text-sm leading-snug font-medium text-blue-700 underline underline-offset-4 group-hover:text-blue-900">
                      {section.heading}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </ScrollReveal>

        {/* Verbatim Annexure D Sections */}
        <div className="mt-6">
          {investorCharter.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="print-avoid-break scroll-mt-24 border-b border-slate-200 py-8 last:border-b-0"
            >
              <ScrollReveal>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
                  {section.heading}
                </h2>

                {section.paragraphs ? (
                  <div className="mt-4 max-w-prose space-y-3 text-base leading-7 text-slate-700">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ) : null}

                {section.items ? (
                  <ul className="mt-4 max-w-prose list-disc space-y-2.5 pl-6 text-base leading-7 text-slate-700 marker:text-slate-500">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}

                {section.note ? (
                  <p className="mt-4 max-w-prose text-sm leading-6 text-slate-600">
                    {section.note}
                  </p>
                ) : null}
              </ScrollReveal>
            </section>
          ))}
        </div>

        {/* Bottom Cross-Links */}
        <ScrollReveal>
          <div className="no-print mt-10 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm leading-6 text-slate-700">
              Related statutory disclosures and escalation contacts:
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                href="/grievance-redressal"
                className="inline-flex min-h-[44px] items-center rounded-sm text-sm font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Grievance Redressal &amp; Escalation Matrix
              </Link>
              <Link
                href="/complaints-data"
                className="inline-flex min-h-[44px] items-center rounded-sm text-sm font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Monthly Complaints Data
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </EnglishContentRegion>
    </>
  );
}

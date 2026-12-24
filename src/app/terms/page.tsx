import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/compliance/PrintButton";
import { EnglishContentRegion } from "@/components/i18n/EnglishContentRegion";
import { HindiPrecedenceNotice } from "@/components/i18n/HindiPrecedenceNotice";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatutoryCallout } from "@/components/ui/StatutoryCallout";
import { clientConfig } from "@/config/clientConfig";
import { sebiStaticTexts } from "@/data/sebiStaticTexts";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Website Terms of Use, regulatory scope boundary, onboarding prerequisite, and refund rules for ${clientConfig.brand.tradeName} (SEBI Reg. No.: ${clientConfig.brand.sebiRegNo}).`,
};

const INLINE_LINK_CLASS =
  "rounded-sm text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

/** Print-ready Terms of Use operating alongside SEBI-mandated MITC (Annexure B). */
export default function TermsPage() {
  const { brand, contact } = clientConfig;
  const { termsOfUse } = sebiStaticTexts;

  return (
    <>
      <PageHeader
        i18nKey="terms"
        narrow={true}
        eyebrow="Legal Documentation"
        title={termsOfUse.title}
        description={`General website Terms of Use for ${brand.tradeName} (SEBI Reg. No.: ${brand.sebiRegNo}).`}
        metaSlot={<PrintButton i18nKey="default" label="Print / Save Clean Copy" />}
      />
      <HindiPrecedenceNotice />

      <EnglishContentRegion className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <ScrollReveal>
          <StatutoryCallout variant="default">
            <p>{termsOfUse.sourceNotice}</p>
          </StatutoryCallout>
        </ScrollReveal>

        <div className="mt-6">
          {termsOfUse.sections.map((section) => (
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
              </ScrollReveal>
            </section>
          ))}
        </div>

        <ScrollReveal>
          <div className="no-print mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm text-slate-700">
            <p>
              Questions regarding these terms:{" "}
              <a
                href={`mailto:${contact.email}`}
                className={`break-all ${INLINE_LINK_CLASS}`}
              >
                {contact.email}
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                href="/disclosures#mitc"
                className={`inline-flex min-h-[44px] items-center font-medium ${INLINE_LINK_CLASS}`}
              >
                MITC (Annexure B)
              </Link>
              <Link
                href="/privacy-policy"
                className={`inline-flex min-h-[44px] items-center font-medium ${INLINE_LINK_CLASS}`}
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </EnglishContentRegion>
    </>
  );
}

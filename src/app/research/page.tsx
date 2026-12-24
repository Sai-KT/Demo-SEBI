import type { Metadata } from "next";
import { PrintButton } from "@/components/compliance/PrintButton";
import { ResearchBriefsIndex } from "@/components/research/ResearchBriefsIndex";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatutoryCallout } from "@/components/ui/StatutoryCallout";
import { clientConfig } from "@/config/clientConfig";
import { RESEARCH_BRIEFS } from "@/data/researchBriefs";

export const metadata: Metadata = {
  title: "Public Research & Methodology Briefs",
  description: `Educational balance-sheet, corporate governance, and sector-methodology briefs published by ${clientConfig.brand.tradeName} (SEBI Reg. No.: ${clientConfig.brand.sebiRegNo}).`,
};

/** Public library of non-advisory educational research & sector-methodology briefs. */
export default function ResearchArchivePage() {
  return (
    <>
      <PageHeader
        eyebrow="Public Methodology Archive"
        title="Public Research & Methodology Briefs"
        description="Non-advisory educational notes documenting our balance-sheet forensics, corporate governance, and capital-goods cycle frameworks."
        metaSlot={<PrintButton label="Print / Save Index" />}
      />

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <ScrollReveal>
          <StatutoryCallout title="Educational Framework Only — Not Investment Advice">
            <p className="max-w-prose">
              All briefs in this public archive illustrate analytical
              methodology using general accounting and governance principles.
              They contain zero stock recommendations, zero issuer ratings, and
              zero personalized investment advice.
            </p>
          </StatutoryCallout>
        </ScrollReveal>

        <ScrollReveal delayMs={90}>
          <ResearchBriefsIndex briefs={RESEARCH_BRIEFS} />
        </ScrollReveal>
      </div>
    </>
  );
}

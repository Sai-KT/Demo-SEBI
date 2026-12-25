import type { Metadata } from "next";
import { PrintButton } from "@/components/compliance/PrintButton";
import { EnglishContentRegion } from "@/components/i18n/EnglishContentRegion";
import { HindiPrecedenceNotice } from "@/components/i18n/HindiPrecedenceNotice";
import { T } from "@/components/i18n/TranslatedText";
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeaderCell,
  DataTableRow,
} from "@/components/ui/DataTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { OfficialChannelVerifier } from "@/components/ui/OfficialChannelVerifier";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { StatutoryCallout } from "@/components/ui/StatutoryCallout";
import { clientConfig } from "@/config/clientConfig";
import { sebiStaticTexts } from "@/data/sebiStaticTexts";

export const metadata: Metadata = {
  title: "Disclosures, MITC & Annual Audit Status",
  description: `Statutory disclaimers, conflict-of-interest disclosures, Regulation 19(vii) AI-usage statement, MITC (Annexure B), and annual compliance audit status for ${clientConfig.brand.tradeName} (SEBI Reg. No.: ${clientConfig.brand.sebiRegNo}).`,
};

const QUICK_JUMP_LINKS = [
  { index: "01", label: "SEBI Disclaimer", href: "#sebi-disclaimer" },
  { index: "02", label: "Conflict of Interest", href: "#conflict-of-interest" },
  { index: "03", label: "AI-Usage Disclosure", href: "#ai-disclosure" },
  { index: "04", label: "MITC (Annexure B)", href: "#mitc" },
  { index: "05", label: "Annual Audit Status", href: "#annual-audit" },
] as const;

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className="ml-1 inline-block h-3.5 w-3.5 shrink-0 align-[-0.125em]"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.25 3.75H3.75v8.5h8.5v-2.5M9.25 3.75h3v3M12.25 3.75 7.5 8.5"
      />
    </svg>
  );
}

function toTelHref(value: string): string {
  return `tel:${value.replace(/[^+\d]/g, "")}`;
}

const INLINE_LINK_CLASS =
  "rounded-sm text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

/** Comprehensive regulatory disclosures hub covering disclaimers, conflicts, AI, MITC, and audit status. */
export default function DisclosuresPage() {
  const { brand, contact, disclosures, isDemoMode, regulatoryLinks } =
    clientConfig;
  const { impersonationAlert } = disclosures;

  return (
    <>
      <PageHeader
        i18nKey="disclosures"
        eyebrow="Regulatory Transparency"
        title="Disclosures, MITC & Annual Audit Status"
        description="Statutory disclaimers, conflict framework, AI disclosure, MITC, and compliance audit status."
        metaSlot={
          <div className="flex flex-wrap items-center gap-3">
            {isDemoMode ? (
              <StatusBadge variant="demo">
                <T en="Demo Placeholder Data" hi="डेमो प्लेसहोल्डर डेटा" />
              </StatusBadge>
            ) : null}
            <PrintButton i18nKey="default" />
          </div>
        }
      />
      <HindiPrecedenceNotice />

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Swiss Numbered Quick-Jump Index Grid (01–05) */}
        <ScrollReveal>
          <nav
            aria-label="Disclosures sections"
            className="no-print"
          >
            <p className="mb-3 font-mono text-xs tracking-[0.14em] text-slate-600 uppercase">
              Contents — Jump to Section
            </p>
            <ol className="grid grid-cols-1 gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-5">
              {QUICK_JUMP_LINKS.map((link) => (
                <li key={link.href} className="bg-[#FAF9F6]">
                  <a
                    href={link.href}
                    className="group flex min-h-[68px] flex-col justify-center gap-1 px-4 py-3 transition-colors duration-150 ease-out hover:bg-white focus-visible:relative focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:outline-none focus-visible:ring-inset"
                  >
                    <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0F2942] tabular-nums">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D]"
                      />
                      <span>{link.index}</span>
                    </span>
                    <span className="text-sm leading-snug font-medium text-blue-700 underline underline-offset-4 group-hover:text-blue-900">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </ScrollReveal>

        {/* Conditional Impersonation Notice & Official Channel Verifier */}
        <section
          id="channel-verifier"
          aria-labelledby="official-channels-heading"
          className="scroll-mt-24 space-y-5"
        >
          <ScrollReveal delayMs={90}>
            <h2
              id="official-channels-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-slate-900"
            >
              <T
                en="Official Channels & Impersonation Status"
                hi="आधिकारिक माध्यम एवं प्रतिरूपण स्थिति"
              />
            </h2>

            <div className="mt-4">
              {impersonationAlert.active ? (
                <StatutoryCallout
                  variant="warning"
                  title="Active Impersonation Alert"
                >
                  {impersonationAlert.publishedDate ? (
                    <p className="font-medium">
                      Published: {impersonationAlert.publishedDate}
                    </p>
                  ) : null}
                  <p className="max-w-prose">{impersonationAlert.message}</p>
                  {impersonationAlert.officialChannelsNote ? (
                    <p className="max-w-prose">
                      {impersonationAlert.officialChannelsNote}
                    </p>
                  ) : null}
                </StatutoryCallout>
              ) : (
                <div className="print-avoid-break flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 space-y-1.5">
                    <StatusBadge variant="verified">
                      No Active Impersonation Alerts
                    </StatusBadge>
                    <p className="max-w-[60ch] text-sm leading-6 text-slate-700">
                      Always verify communications strictly against our
                      registered SEBI number{" "}
                      <span className="font-mono font-medium text-slate-900 tabular-nums">
                        {brand.sebiRegNo}
                      </span>
                      , email{" "}
                      <a
                        href={`mailto:${contact.email}`}
                        className={`break-all ${INLINE_LINK_CLASS}`}
                      >
                        {contact.email}
                      </a>
                      , and phone{" "}
                      <a
                        href={toTelHref(contact.phone)}
                        className={`font-mono tabular-nums ${INLINE_LINK_CLASS}`}
                      >
                        {contact.phone}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={120}>
            <OfficialChannelVerifier
              idPrefix="disclosures"
              headingLevel="h3"
              reportLinkMode="contact"
            />
          </ScrollReveal>
        </section>

        {/* Section 1: Mandatory SEBI Disclaimer */}
        <EnglishContentRegion className="space-y-12">
        <section id="sebi-disclaimer" className="scroll-mt-24">
          <ScrollReveal>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
              Mandatory SEBI Disclaimer
            </h2>
            <StatutoryCallout
              variant="default"
              title="SEBI Master Circular — Paragraph 11.2(iii) Standard Warning"
              className="mt-4"
            >
              <p className="max-w-prose text-base leading-7 text-slate-900">
                {sebiStaticTexts.verbatimNoGuaranteeDisclaimer}
              </p>
              <p className="max-w-prose text-base leading-7 text-slate-800">
                {sebiStaticTexts.standardMarketRiskWarning}
              </p>
            </StatutoryCallout>
          </ScrollReveal>
        </section>

        {/* Section 2: Business Activity & Conflict of Interest */}
        <section
          id="conflict-of-interest"
          className="scroll-mt-24 border-t border-slate-200 pt-10"
        >
          <ScrollReveal>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
              Business Activity &amp; Conflict of Interest Disclosures
            </h2>

            <div className="print-avoid-break mt-5 rounded-lg border border-slate-200 bg-[#FAF9F6] p-5 print:bg-white">
              <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                    Registered Name
                  </dt>
                  <dd className="mt-1 leading-6 text-slate-900">
                    {brand.registeredName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                    SEBI Registration No.
                  </dt>
                  <dd className="mt-1 font-mono leading-6 font-semibold text-[#0F2942] tabular-nums print:text-slate-900">
                    {brand.sebiRegNo}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                    BSE Enlistment No.
                  </dt>
                  <dd className="mt-1 font-mono leading-6 font-semibold text-slate-900 tabular-nums">
                    {brand.bseEnlistmentNo}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                    Registration Type
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-2 leading-6 text-slate-900">
                    <span>{brand.registrationType}</span>
                    {brand.isPartTimeRA ? (
                      <StatusBadge variant="neutral">
                        Part-Time Research Analyst
                      </StatusBadge>
                    ) : null}
                  </dd>
                </div>
              </dl>

              <div className="no-print mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-3.5 text-sm">
                <a
                  href={regulatoryLinks.sebiRegister}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center font-medium ${INLINE_LINK_CLASS}`}
                >
                  <span>Verify on SEBI Intermediary Register</span>
                  <ExternalLinkIcon />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href={regulatoryLinks.bseRaasb}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center font-medium ${INLINE_LINK_CLASS}`}
                >
                  <span>Verify on BSE (RAASB) Directory</span>
                  <ExternalLinkIcon />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>

            <p className="mt-6 max-w-prose text-base leading-7 text-slate-700">
              {disclosures.conflictOfInterestSummary}
            </p>
          </ScrollReveal>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {sebiStaticTexts.conflictOfInterestClauses.map((clause, index) => (
              <ScrollReveal
                key={clause.id}
                delayMs={(index % 2) * 90}
                className="flex"
              >
                <article className="print-avoid-break w-full rounded-lg border border-slate-200 bg-white p-6">
                  <h3 className="font-sans text-base font-semibold text-slate-900">
                    {clause.heading}
                  </h3>
                  {clause.paragraphs ? (
                    <div className="mt-2 max-w-[60ch] space-y-2 text-sm leading-6 text-slate-700">
                      {clause.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null}
                  {clause.items ? (
                    <ul className="mt-2 max-w-[60ch] list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-700 marker:text-slate-500">
                      {clause.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  {clause.note ? (
                    <p className="mt-2 max-w-[60ch] text-sm leading-6 text-slate-600">
                      {clause.note}
                    </p>
                  ) : null}
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Section 3: AI-Usage Disclosure */}
        <section
          id="ai-disclosure"
          className="scroll-mt-24 border-t border-slate-200 pt-10"
        >
          <ScrollReveal>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
              Artificial Intelligence (AI) Usage Disclosure — Regulations 19(vii)
              &amp; 24(7)
            </h2>
            <div className="print-avoid-break mt-4 rounded-lg border border-slate-200 bg-white p-6">
              <p className="max-w-prose text-base leading-7 text-slate-700">
                {disclosures.aiUsageStatement}
              </p>
            </div>
          </ScrollReveal>
        </section>

        {/* Section 4: MITC (Annexure B) */}
        <section
          id="mitc"
          className="scroll-mt-24 border-t border-slate-200 pt-10"
        >
          <ScrollReveal>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
              {sebiStaticTexts.mitc.title}
            </h2>
            <StatutoryCallout variant="default" className="mt-4">
              <p className="max-w-prose">{sebiStaticTexts.mitc.sourceNotice}</p>
            </StatutoryCallout>
          </ScrollReveal>

          <div className="mt-6 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
            {sebiStaticTexts.mitc.sections.map((section) => (
              <ScrollReveal key={section.id} delayMs={0}>
                <div className="print-avoid-break p-6">
                  <h3 className="font-sans text-lg font-semibold text-slate-900">
                    {section.heading}
                  </h3>
                  {section.paragraphs ? (
                    <div className="mt-3 max-w-prose space-y-2.5 text-base leading-7 text-slate-700">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null}
                  {section.items ? (
                    <ul className="mt-3 max-w-prose list-disc space-y-2 pl-6 text-base leading-7 text-slate-700 marker:text-slate-500">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  {section.note ? (
                    <p className="mt-3 max-w-[60ch] text-sm leading-6 text-slate-600">
                      {section.note}
                    </p>
                  ) : null}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Section 5: Annual Compliance Audit Status */}
        <section
          id="annual-audit"
          className="scroll-mt-24 border-t border-slate-200 pt-10"
        >
          <ScrollReveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
                Annual Compliance Audit Status
              </h2>
              {isDemoMode ? (
                <StatusBadge variant="demo">Demo Placeholder Data</StatusBadge>
              ) : null}
            </div>

            <DataTable
              caption={`Annual Compliance Audit Status for ${brand.tradeName}${isDemoMode ? " (Demo Placeholder Data)" : ""}`}
              minWidthClassName="min-w-[640px]"
              className="mt-6"
            >
            <DataTableHead>
              <DataTableRow>
                <DataTableHeaderCell>Financial Year</DataTableHeaderCell>
                <DataTableHeaderCell>Compliance Status</DataTableHeaderCell>
                <DataTableHeaderCell>Adverse Findings</DataTableHeaderCell>
                <DataTableHeaderCell>Action Taken</DataTableHeaderCell>
              </DataTableRow>
            </DataTableHead>
            <DataTableBody>
              {disclosures.annualAuditHistory.map((row) => (
                <DataTableRow key={row.financialYear}>
                  <DataTableCell
                    headerScope="row"
                    className="font-mono whitespace-nowrap tabular-nums"
                  >
                    {row.financialYear}
                  </DataTableCell>
                  <DataTableCell>
                    <StatusBadge
                      variant={
                        row.complianceStatus === "Complied"
                          ? "verified"
                          : "neutral"
                      }
                    >
                      {row.complianceStatus}
                    </StatusBadge>
                  </DataTableCell>
                  <DataTableCell>{row.adverseFindings}</DataTableCell>
                  <DataTableCell>{row.actionTaken}</DataTableCell>
                </DataTableRow>
              ))}
            </DataTableBody>
          </DataTable>

          <p className="mt-3 max-w-[60ch] text-sm leading-6 text-slate-600">
            Published pursuant to SEBI Master Circular Para 1.14(d) and BSE
            (RAASB) Notice 20260504-19 regarding annual compliance audit
            disclosures.
            {isDemoMode
              ? " Entries shown above are illustrative demo placeholders only."
              : ""}
          </p>

          {disclosures.auditReportsFolderUrl ? (
            <div className="no-print mt-5">
              <a
                href={disclosures.auditReportsFolderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[44px] items-center text-sm font-semibold ${INLINE_LINK_CLASS}`}
              >
                <span>View Signed Annual Compliance Audit Reports</span>
                <ExternalLinkIcon />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          ) : null}
          </ScrollReveal>
        </section>
        </EnglishContentRegion>
      </div>
    </>
  );
}

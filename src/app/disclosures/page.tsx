import type { Metadata } from "next";
import { PrintButton } from "@/components/compliance/PrintButton";
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeaderCell,
  DataTableRow,
} from "@/components/ui/DataTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { StatutoryCallout } from "@/components/ui/StatutoryCallout";
import { clientConfig } from "@/config/clientConfig";
import { sebiStaticTexts } from "@/data/sebiStaticTexts";

export const metadata: Metadata = {
  title: "Disclosures, MITC & Annual Audit Status",
  description: `Statutory disclaimers, conflict-of-interest disclosures, Regulation 19(vii) AI-usage statement, MITC (Annexure B), and annual compliance audit status for ${clientConfig.brand.tradeName} (SEBI Reg. No.: ${clientConfig.brand.sebiRegNo}).`,
};

const QUICK_JUMP_LINKS = [
  { label: "SEBI Disclaimer", href: "#sebi-disclaimer" },
  { label: "Conflict of Interest", href: "#conflict-of-interest" },
  { label: "AI-Usage Disclosure", href: "#ai-disclosure" },
  { label: "MITC (Annexure B)", href: "#mitc" },
  { label: "Annual Audit Status", href: "#annual-audit" },
] as const;

function toTelHref(value: string): string {
  return `tel:${value.replace(/[^+\d]/g, "")}`;
}

const INLINE_LINK_CLASS =
  "rounded-sm text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

/** Comprehensive regulatory disclosures hub covering disclaimers, conflicts, AI, MITC, and audit status. */
export default function DisclosuresPage() {
  const { brand, contact, disclosures } = clientConfig;
  const { impersonationAlert } = disclosures;

  return (
    <>
      <PageHeader
        eyebrow="Regulatory Transparency"
        title="Disclosures, MITC & Annual Audit Status"
        description={`Statutory disclosures, conflict-of-interest framework, AI-usage statement under Regulation 19(vii), Most Important Terms and Conditions (Annexure B), and annual compliance audit status for ${brand.tradeName}.`}
        metaSlot={<PrintButton />}
      />

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Quick Jump Anchor Strip */}
        <nav
          aria-label="Disclosures sections"
          className="no-print rounded-lg border border-slate-200 bg-[#FAF9F6] px-5 py-4"
        >
          <p className="text-xs font-semibold tracking-widest text-slate-700 uppercase">
            Jump to Section
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
            {QUICK_JUMP_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`inline-flex min-h-[36px] items-center text-sm font-medium ${INLINE_LINK_CLASS}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Conditional Impersonation Notice Slot */}
        {impersonationAlert.active ? (
          <StatutoryCallout variant="warning" title="Active Impersonation Alert">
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
            <div className="space-y-1.5">
              <StatusBadge variant="verified">
                No Active Impersonation Alerts
              </StatusBadge>
              <p className="max-w-prose text-sm leading-6 text-slate-700">
                Always verify communications strictly against our registered
                SEBI number{" "}
                <span className="font-mono font-medium text-slate-900 tabular-nums">
                  {brand.sebiRegNo}
                </span>
                , email{" "}
                <a
                  href={`mailto:${contact.email}`}
                  className={INLINE_LINK_CLASS}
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

        {/* Section 1: Mandatory SEBI Disclaimer */}
        <section id="sebi-disclaimer" className="scroll-mt-24">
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
        </section>

        {/* Section 2: Business Activity & Conflict of Interest */}
        <section
          id="conflict-of-interest"
          className="scroll-mt-24 border-t border-slate-200 pt-10"
        >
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
          </div>

          <p className="mt-6 max-w-prose text-base leading-7 text-slate-700">
            {disclosures.conflictOfInterestSummary}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {sebiStaticTexts.conflictOfInterestClauses.map((clause) => (
              <article
                key={clause.id}
                className="print-avoid-break rounded-lg border border-slate-200 bg-white p-6"
              >
                <h3 className="font-sans text-base font-semibold text-slate-900">
                  {clause.heading}
                </h3>
                {clause.paragraphs ? (
                  <div className="mt-2 max-w-prose space-y-2 text-sm leading-6 text-slate-700">
                    {clause.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ) : null}
                {clause.items ? (
                  <ul className="mt-2 max-w-prose list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-700 marker:text-slate-500">
                    {clause.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {clause.note ? (
                  <p className="mt-2 max-w-prose text-sm leading-6 text-slate-600">
                    {clause.note}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        {/* Section 3: AI-Usage Disclosure */}
        <section
          id="ai-disclosure"
          className="scroll-mt-24 border-t border-slate-200 pt-10"
        >
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
            Artificial Intelligence (AI) Usage Disclosure — Regulation 19(vii)
          </h2>
          <div className="print-avoid-break mt-4 rounded-lg border border-slate-200 bg-white p-6">
            <p className="max-w-prose text-base leading-7 text-slate-700">
              {disclosures.aiUsageStatement}
            </p>
          </div>
        </section>

        {/* Section 4: MITC (Annexure B) */}
        <section
          id="mitc"
          className="scroll-mt-24 border-t border-slate-200 pt-10"
        >
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
            {sebiStaticTexts.mitc.title}
          </h2>
          <StatutoryCallout variant="default" className="mt-4">
            <p className="max-w-prose">{sebiStaticTexts.mitc.sourceNotice}</p>
          </StatutoryCallout>

          <div className="mt-6 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
            {sebiStaticTexts.mitc.sections.map((section) => (
              <div key={section.id} className="print-avoid-break p-6">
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
                  <p className="mt-3 max-w-prose text-sm leading-6 text-slate-600">
                    {section.note}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Annual Compliance Audit Status */}
        <section
          id="annual-audit"
          className="scroll-mt-24 border-t border-slate-200 pt-10"
        >
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
            Annual Compliance Audit Status
          </h2>
          <p className="mt-2 max-w-prose text-base leading-7 text-slate-700">
            Summary of annual compliance audits conducted pursuant to the SEBI
            (Research Analysts) Regulations, 2014.
          </p>

          <DataTable
            caption={`Annual Compliance Audit Status for ${brand.tradeName}`}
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
        </section>
      </div>
    </>
  );
}

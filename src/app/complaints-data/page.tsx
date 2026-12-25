import type { Metadata } from "next";
import Link from "next/link";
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
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { StatutoryCallout } from "@/components/ui/StatutoryCallout";
import { clientConfig } from "@/config/clientConfig";
import {
  assertComplaintsMath,
  calculateGrandTotal,
  demoComplaints,
} from "@/data/demoComplaints";

// Fail loudly at build time if Annexure E numbers or carry-forwards drift.
assertComplaintsMath(demoComplaints);

const table1GrandTotal = calculateGrandTotal(demoComplaints.currentMonthRows);

const monthlyOpeningCarryForward =
  demoComplaints.fyMonthlyTrend[0].carriedForward;
const monthlyTotalReceived = demoComplaints.fyMonthlyTrend.reduce(
  (sum, row) => sum + row.received,
  0,
);
const monthlyTotalResolved = demoComplaints.fyMonthlyTrend.reduce(
  (sum, row) => sum + row.resolved,
  0,
);
const monthlyClosingPending =
  demoComplaints.fyMonthlyTrend[demoComplaints.fyMonthlyTrend.length - 1]
    .pending;

const annualOpeningCarryForward = demoComplaints.annualTrend[0].carriedForward;
const annualTotalReceived = demoComplaints.annualTrend.reduce(
  (sum, row) => sum + row.received,
  0,
);
const annualTotalResolved = demoComplaints.annualTrend.reduce(
  (sum, row) => sum + row.resolved,
  0,
);
const annualClosingPending =
  demoComplaints.annualTrend[demoComplaints.annualTrend.length - 1].pending;

export const metadata: Metadata = {
  title: "Investor Complaints Data (Annexure E)",
  description: `Monthly and annual investor complaints disposal disclosures (SEBI Annexure E) for ${clientConfig.brand.tradeName} (SEBI Reg. No.: ${clientConfig.brand.sebiRegNo}).`,
};

const INLINE_LINK_CLASS =
  "rounded-sm text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

/** SEBI Annexure E monthly, FY-trend, and annual complaint disposal disclosures. */
export default function ComplaintsDataPage() {
  const { brand, isDemoMode } = clientConfig;
  const { footnotes } = demoComplaints;

  return (
    <>
      <PageHeader
        i18nKey="complaintsData"
        eyebrow="SEBI Annexure E"
        title="Investor Complaints Data"
        description="Monthly and annual Annexure E complaints disclosures, updated by the 7th of every succeeding month."
        metaSlot={
          <div className="flex flex-wrap items-center gap-3">
            {isDemoMode ? (
              <StatusBadge variant="demo">
                <T en="Demo Placeholder Data" hi="डेमो प्लेसहोल्डर डेटा" />
              </StatusBadge>
            ) : null}
            <StatusBadge variant="neutral">
              <T en="Data Updated As Of: " hi="अद्यतन तिथि: " />
              {demoComplaints.lastUpdatedDate}
            </StatusBadge>
            <PrintButton i18nKey="default" label="Print / Save Clean Copy" />
          </div>
        }
      />
      <HindiPrecedenceNotice />

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Compact 3-Metric Transparency Snapshot (computed dynamically from Annexure E data) */}
        <ScrollReveal>
          <section aria-label="Complaints transparency snapshot">
            <dl className="print-avoid-break grid grid-cols-1 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-[#FAF9F6] sm:grid-cols-3 sm:divide-x sm:divide-y-0 print:bg-white">
              <div className="px-6 py-5">
                <dt className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-slate-600 uppercase">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D] print:bg-slate-500"
                  />
                  <span>
                    <T en="Pending This Month" hi="इस माह लंबित" />
                  </span>
                </dt>
                <dd className="mt-2">
                  <span className="block font-mono text-2xl font-semibold text-[#0F2942] tabular-nums sm:text-3xl print:text-slate-900">
                    {table1GrandTotal.totalPending}
                  </span>
                  <span className="mt-1 block text-xs text-slate-600">
                    <T en="As of " hi="माह अंत: " />
                    {demoComplaints.asOfMonthLabel}
                  </span>
                </dd>
              </div>

              <div className="px-6 py-5">
                <dt className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-slate-600 uppercase">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D] print:bg-slate-500"
                  />
                  <span>
                    <T en="Resolved (Current FY)" hi="निस्तारित (चालू वित्त वर्ष)" />
                  </span>
                </dt>
                <dd className="mt-2">
                  <span className="block font-mono text-2xl font-semibold text-[#0F2942] tabular-nums sm:text-3xl print:text-slate-900">
                    {monthlyTotalResolved}
                  </span>
                  <span className="mt-1 block text-xs text-slate-600">
                    {demoComplaints.fyLabel}{" "}
                    <T en="cumulative" hi="संचयी" />
                  </span>
                </dd>
              </div>

              <div className="px-6 py-5">
                <dt className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-slate-600 uppercase">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D] print:bg-slate-500"
                  />
                  <span>
                    <T en="Impersonation Complaints" hi="प्रतिरूपण शिकायतें" />
                  </span>
                </dt>
                <dd className="mt-2">
                  <span className="block font-mono text-2xl font-semibold text-[#0F2942] tabular-nums sm:text-3xl print:text-slate-900">
                    {demoComplaints.impersonationComplaintsCount}
                  </span>
                  <span className="mt-1 block text-xs text-slate-600">
                    {demoComplaints.asOfMonthLabel}
                  </span>
                </dd>
              </div>
            </dl>
          </section>
        </ScrollReveal>

        {/* Table 1: Current Month Complaints */}
        <EnglishContentRegion className="space-y-12">
        <section aria-labelledby="table-1-heading">
          <ScrollReveal>
            <h2
              id="table-1-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-slate-900"
            >
              Data for the month ending — {demoComplaints.asOfMonthLabel}
            </h2>

            <DataTable
              caption={`SEBI Annexure E Table 1 — Investor complaints data for ${brand.tradeName} for the month ending ${demoComplaints.asOfMonthLabel}`}
              minWidthClassName="min-w-[920px]"
              className="mt-5"
            >
            <DataTableHead>
              <DataTableRow>
                <DataTableHeaderCell>Sr. No.</DataTableHeaderCell>
                <DataTableHeaderCell>Received from</DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Pending at the end of last month
                </DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Received
                </DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Resolved*
                </DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Total Pending#
                </DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Pending complaints (more than 3 months)
                </DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Average Resolution time^ (in days)
                </DataTableHeaderCell>
              </DataTableRow>
            </DataTableHead>
            <DataTableBody>
              {demoComplaints.currentMonthRows.map((row) => (
                <DataTableRow key={row.receivedFrom}>
                  <DataTableCell numeric align="left">
                    {row.srNo}
                  </DataTableCell>
                  <DataTableCell headerScope="row">
                    {row.receivedFrom}
                  </DataTableCell>
                  <DataTableCell numeric>{row.pendingLastMonth}</DataTableCell>
                  <DataTableCell numeric>{row.received}</DataTableCell>
                  <DataTableCell numeric>{row.resolved}</DataTableCell>
                  <DataTableCell numeric>{row.totalPending}</DataTableCell>
                  <DataTableCell numeric>
                    {row.pendingOver3Months}
                  </DataTableCell>
                  <DataTableCell numeric>
                    {row.avgResolutionDays === null
                      ? "—"
                      : row.avgResolutionDays}
                  </DataTableCell>
                </DataTableRow>
              ))}
              <DataTableRow summary>
                <DataTableCell numeric align="left">
                  {" "}
                </DataTableCell>
                <DataTableCell headerScope="row" className="font-semibold">
                  {table1GrandTotal.label}
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {table1GrandTotal.pendingLastMonth}
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {table1GrandTotal.received}
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {table1GrandTotal.resolved}
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {table1GrandTotal.totalPending}
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {table1GrandTotal.pendingOver3Months}
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {table1GrandTotal.avgResolutionDays === null
                    ? "—"
                    : table1GrandTotal.avgResolutionDays}
                </DataTableCell>
              </DataTableRow>
            </DataTableBody>
          </DataTable>
          </ScrollReveal>

          {/* Mandatory Impersonation Complaints Line */}
          <ScrollReveal delayMs={90}>
            <div className="print-avoid-break mt-4 flex flex-col gap-3 rounded-r-lg border border-slate-200 border-l-4 border-l-[#0F2942] bg-[#FAF9F6] px-5 py-4 sm:flex-row sm:items-center sm:justify-between print:border-l-slate-900 print:bg-white">
              <p className="text-sm leading-6 font-medium text-slate-900">
                {demoComplaints.impersonationLabel}:
              </p>
              <span className="inline-flex w-fit shrink-0 items-center rounded-md border border-slate-300 bg-white px-3 py-1 font-mono text-sm font-semibold text-[#0F2942] tabular-nums print:text-slate-900">
                {demoComplaints.impersonationComplaintsCount}
              </span>
            </div>
          </ScrollReveal>

          {/* Exact Annexure E Footnotes */}
          <ScrollReveal delayMs={120}>
            <div className="mt-4 max-w-[60ch] space-y-1.5 text-sm leading-6 text-slate-700">
              <p>{footnotes.resolvedNote}</p>
              <p>{footnotes.pendingNote}</p>
              <p>{footnotes.avgTimeNote}</p>
            </div>
          </ScrollReveal>
        </section>

        {/* Table 2: Trend of Monthly Disposal (Current FY) */}
        <section
          aria-labelledby="table-2-heading"
          className="border-t border-slate-200 pt-10"
        >
          <ScrollReveal>
            <h2
              id="table-2-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-slate-900"
            >
              Trend of Monthly Disposal of Complaints ({demoComplaints.fyLabel})
            </h2>

            <DataTable
              caption={`SEBI Annexure E Table 2 — Trend of monthly disposal of complaints for ${brand.tradeName} during ${demoComplaints.fyLabel}`}
              minWidthClassName="min-w-[760px]"
              className="mt-5"
            >
            <DataTableHead>
              <DataTableRow>
                <DataTableHeaderCell>Sr. No.</DataTableHeaderCell>
                <DataTableHeaderCell>Month</DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Carried forward from previous month
                </DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Received
                </DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Resolved*
                </DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Pending#
                </DataTableHeaderCell>
              </DataTableRow>
            </DataTableHead>
            <DataTableBody>
              {demoComplaints.fyMonthlyTrend.map((row) => (
                <DataTableRow key={row.month}>
                  <DataTableCell numeric align="left">
                    {row.srNo}
                  </DataTableCell>
                  <DataTableCell headerScope="row">{row.month}</DataTableCell>
                  <DataTableCell numeric>{row.carriedForward}</DataTableCell>
                  <DataTableCell numeric>{row.received}</DataTableCell>
                  <DataTableCell numeric>{row.resolved}</DataTableCell>
                  <DataTableCell numeric>{row.pending}</DataTableCell>
                </DataTableRow>
              ))}
              <DataTableRow summary>
                <DataTableCell numeric align="left">
                  {" "}
                </DataTableCell>
                <DataTableCell headerScope="row" className="font-semibold">
                  Grand Total (Opening / Sum / Closing)
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {monthlyOpeningCarryForward}
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {monthlyTotalReceived}
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {monthlyTotalResolved}
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {monthlyClosingPending}
                </DataTableCell>
              </DataTableRow>
            </DataTableBody>
          </DataTable>

          <p className="mt-3 max-w-prose text-sm leading-6 text-slate-600">
            Note: In the Grand Total row, Carried forward shows the opening
            balance of the period and Pending# shows the closing balance;
            Received and Resolved* reflect cumulative totals.
          </p>
          </ScrollReveal>
        </section>

        {/* Table 3: Trend of Annual Disposal */}
        <section
          aria-labelledby="table-3-heading"
          className="border-t border-slate-200 pt-10"
        >
          <ScrollReveal>
            <h2
              id="table-3-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-slate-900"
            >
              Trend of Annual Disposal of Complaints
            </h2>

            <DataTable
              caption={`SEBI Annexure E Table 3 — Trend of annual disposal of complaints for ${brand.tradeName}`}
              minWidthClassName="min-w-[760px]"
              className="mt-5"
            >
            <DataTableHead>
              <DataTableRow>
                <DataTableHeaderCell>Sr. No.</DataTableHeaderCell>
                <DataTableHeaderCell>Year</DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Carried forward from previous year
                </DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Received
                </DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Resolved*
                </DataTableHeaderCell>
                <DataTableHeaderCell align="right">
                  Pending#
                </DataTableHeaderCell>
              </DataTableRow>
            </DataTableHead>
            <DataTableBody>
              {demoComplaints.annualTrend.map((row) => (
                <DataTableRow key={row.year}>
                  <DataTableCell numeric align="left">
                    {row.srNo}
                  </DataTableCell>
                  <DataTableCell
                    headerScope="row"
                    className="font-mono whitespace-nowrap tabular-nums"
                  >
                    {row.year}
                  </DataTableCell>
                  <DataTableCell numeric>{row.carriedForward}</DataTableCell>
                  <DataTableCell numeric>{row.received}</DataTableCell>
                  <DataTableCell numeric>{row.resolved}</DataTableCell>
                  <DataTableCell numeric>{row.pending}</DataTableCell>
                </DataTableRow>
              ))}
              <DataTableRow summary>
                <DataTableCell numeric align="left">
                  {" "}
                </DataTableCell>
                <DataTableCell headerScope="row" className="font-semibold">
                  Grand Total (Opening / Sum / Closing)
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {annualOpeningCarryForward}
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {annualTotalReceived}
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {annualTotalResolved}
                </DataTableCell>
                <DataTableCell numeric className="font-semibold text-slate-900">
                  {annualClosingPending}
                </DataTableCell>
              </DataTableRow>
            </DataTableBody>
          </DataTable>

          <p className="mt-3 max-w-prose text-sm leading-6 text-slate-600">
            Note: In the Grand Total row, Carried forward shows the opening
            balance across listed years and Pending# shows the latest closing
            balance; Received and Resolved* reflect cumulative totals.
          </p>
          </ScrollReveal>
        </section>

        {/* Bottom Cross-Link */}
        <section aria-label="Related grievance links" className="no-print">
          <ScrollReveal>
            <StatutoryCallout title="Need to File or Escalate a Grievance?">
              <p>
                View our 5-row Escalation Matrix, 21-calendar-day resolution
                commitment, and direct SEBI SCORES 2.0 / SMART ODR portals, or
                review the Investor Charter:
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
                <Link
                  href="/grievance-redressal"
                  className={`inline-flex min-h-[44px] items-center font-medium ${INLINE_LINK_CLASS}`}
                >
                  Grievance Redressal &amp; Escalation Matrix
                </Link>
                <Link
                  href="/investor-charter"
                  className={`inline-flex min-h-[44px] items-center font-medium ${INLINE_LINK_CLASS}`}
                >
                  Investor Charter (Annexure D)
                </Link>
              </div>
            </StatutoryCallout>
          </ScrollReveal>
        </section>
        </EnglishContentRegion>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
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
import { StatutoryCallout } from "@/components/ui/StatutoryCallout";
import { clientConfig } from "@/config/clientConfig";

export const metadata: Metadata = {
  title: "Grievance Redressal & Escalation Matrix",
  description: `Direct 21-calendar-day grievance redressal process, SEBI SCORES 2.0 and SMART ODR links, and the 5-row Escalation Matrix for ${clientConfig.brand.tradeName}.`,
};

function isLinkablePhone(value: string): boolean {
  return !/not applicable/i.test(value) && /\d/.test(value);
}

function toTelHref(value: string): string {
  return `tel:${value.replace(/[^+\d]/g, "")}`;
}

function isLinkableEmail(value: string): boolean {
  return !/not applicable/i.test(value) && value.includes("@");
}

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

const INLINE_LINK_CLASS =
  "rounded-sm text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

/** Three-step grievance escalation guide and mandatory 5-row SEBI Escalation Matrix. */
export default function GrievanceRedressalPage() {
  const { brand, contact, escalationMatrix, regulatoryLinks } = clientConfig;

  return (
    <>
      <PageHeader
        eyebrow="Investor Grievance Redressal"
        title="Grievance Redressal & Escalation Matrix"
        description={`Investors may raise grievances directly with ${brand.tradeName} under a 21-calendar-day resolution commitment, or escalate unresolved matters through SEBI SCORES 2.0 and SMART ODR.`}
        metaSlot={<PrintButton />}
      />

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Section 1: 3-Step Escalation Process */}
        <section aria-labelledby="escalation-process-heading">
          <h2
            id="escalation-process-heading"
            className="font-serif text-2xl font-semibold tracking-tight text-slate-900"
          >
            Three-Step Grievance Redressal Process
          </h2>
          <p className="mt-2 max-w-prose text-base leading-7 text-slate-700">
            Please follow the sequential escalation stages below for timely
            review and formal dispute resolution.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="print-avoid-break rounded-lg border border-slate-200 bg-white p-6">
              <p className="font-mono text-sm font-semibold tracking-wider text-blue-700 tabular-nums print:text-slate-700">
                01
              </p>
              <h3 className="mt-3 font-sans text-lg font-semibold text-slate-900">
                Write Directly to the Research Analyst (21-Day SLA)
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Submit your grievance directly by email or phone during working
                hours. We endeavor to resolve every complaint within 21 calendar
                days from receipt.
              </p>
              <dl className="mt-4 space-y-1.5 text-sm leading-6 text-slate-700">
                <div>
                  <dt className="inline font-semibold text-slate-900">
                    Email:{" "}
                  </dt>
                  <dd className="inline break-all">
                    {isLinkableEmail(contact.email) ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className={INLINE_LINK_CLASS}
                      >
                        {contact.email}
                      </a>
                    ) : (
                      contact.email
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-slate-900">
                    Phone:{" "}
                  </dt>
                  <dd className="inline font-mono tabular-nums">
                    {isLinkablePhone(contact.phone) ? (
                      <a
                        href={toTelHref(contact.phone)}
                        className={INLINE_LINK_CLASS}
                      >
                        {contact.phone}
                      </a>
                    ) : (
                      contact.phone
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-slate-900">
                    Hours:{" "}
                  </dt>
                  <dd className="inline">{contact.workingHours}</dd>
                </div>
              </dl>
            </article>

            <article className="print-avoid-break flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6">
              <div>
                <p className="font-mono text-sm font-semibold tracking-wider text-blue-700 tabular-nums print:text-slate-700">
                  02
                </p>
                <h3 className="mt-3 font-sans text-lg font-semibold text-slate-900">
                  Escalate via SEBI SCORES 2.0
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  If your grievance is not resolved within 21 calendar days or
                  you are dissatisfied with the response, you may lodge a
                  complaint online on SEBI&apos;s SCORES 2.0 portal.
                </p>
              </div>
              <div className="mt-5">
                <a
                  href={regulatoryLinks.scores}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center text-sm font-semibold ${INLINE_LINK_CLASS}`}
                >
                  <span>Open SEBI SCORES 2.0</span>
                  <ExternalLinkIcon />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </article>

            <article className="print-avoid-break flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6">
              <div>
                <p className="font-mono text-sm font-semibold tracking-wider text-blue-700 tabular-nums print:text-slate-700">
                  03
                </p>
                <h3 className="mt-3 font-sans text-lg font-semibold text-slate-900">
                  Initiate Online Dispute Resolution (SMART ODR)
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  If you remain dissatisfied after exhausting direct and SCORES
                  2.0 redressal channels, online conciliation or arbitration can
                  be initiated through the SMART ODR portal.
                </p>
              </div>
              <div className="mt-5">
                <a
                  href={regulatoryLinks.smartOdr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center text-sm font-semibold ${INLINE_LINK_CLASS}`}
                >
                  <span>Open SMART ODR Portal</span>
                  <ExternalLinkIcon />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* Section 2: Mandatory 5-Row Escalation Matrix Table */}
        <section aria-labelledby="escalation-matrix-heading">
          <h2
            id="escalation-matrix-heading"
            className="font-serif text-2xl font-semibold tracking-tight text-slate-900"
          >
            Official Escalation Matrix
          </h2>
          <p className="mt-2 max-w-prose text-base leading-7 text-slate-700">
            All five statutory escalation levels are listed below in accordance
            with SEBI disclosure requirements.
          </p>

          <DataTable
            caption={`Official Grievance Escalation Matrix for ${brand.tradeName}`}
            minWidthClassName="min-w-[860px]"
            className="mt-6"
          >
            <DataTableHead>
              <DataTableRow>
                <DataTableHeaderCell>
                  Details of Designation
                </DataTableHeaderCell>
                <DataTableHeaderCell>Contact Person Name</DataTableHeaderCell>
                <DataTableHeaderCell>Address</DataTableHeaderCell>
                <DataTableHeaderCell>Contact No.</DataTableHeaderCell>
                <DataTableHeaderCell>Email ID</DataTableHeaderCell>
                <DataTableHeaderCell>Working Hours</DataTableHeaderCell>
              </DataTableRow>
            </DataTableHead>
            <DataTableBody>
              {escalationMatrix.map((row) => (
                <DataTableRow key={row.designation}>
                  <DataTableCell headerScope="row" className="whitespace-nowrap">
                    {row.designation}
                  </DataTableCell>
                  <DataTableCell>{row.contactPerson}</DataTableCell>
                  <DataTableCell>{row.address}</DataTableCell>
                  <DataTableCell className="whitespace-nowrap font-mono tabular-nums">
                    {isLinkablePhone(row.contactNo) ? (
                      <a
                        href={toTelHref(row.contactNo)}
                        className={INLINE_LINK_CLASS}
                      >
                        {row.contactNo}
                      </a>
                    ) : (
                      row.contactNo
                    )}
                  </DataTableCell>
                  <DataTableCell className="whitespace-nowrap">
                    {isLinkableEmail(row.email) ? (
                      <a
                        href={`mailto:${row.email}`}
                        className={INLINE_LINK_CLASS}
                      >
                        {row.email}
                      </a>
                    ) : (
                      row.email
                    )}
                  </DataTableCell>
                  <DataTableCell>{row.workingHours}</DataTableCell>
                </DataTableRow>
              ))}
            </DataTableBody>
          </DataTable>
        </section>

        {/* Section 3: Related Statutory Resources */}
        <section aria-label="Related statutory resources" className="no-print">
          <StatutoryCallout title="Related Statutory Resources">
            <p>
              Investors may also review monthly complaint disposal statistics
              or reach the Accessibility Nodal Officer for Persons with
              Disabilities:
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
              <Link
                href="/complaints-data"
                className={`inline-flex min-h-[44px] items-center font-medium ${INLINE_LINK_CLASS}`}
              >
                Monthly Complaints Data (Annexure E)
              </Link>
              <Link
                href="/accessibility"
                className={`inline-flex min-h-[44px] items-center font-medium ${INLINE_LINK_CLASS}`}
              >
                Digital Accessibility &amp; Nodal Officer Support
              </Link>
            </div>
          </StatutoryCallout>
        </section>
      </div>
    </>
  );
}

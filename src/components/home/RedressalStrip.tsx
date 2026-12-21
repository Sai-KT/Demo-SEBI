import Link from "next/link";
import { clientConfig } from "@/config/clientConfig";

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

const COMPLIANCE_DIRECTORY_LINKS = [
  { label: "Investor Charter", href: "/investor-charter" },
  { label: "Monthly Complaints Data", href: "/complaints-data" },
  { label: "Grievance Redressal Matrix", href: "/grievance-redressal" },
  { label: "Accessibility Statement", href: "/accessibility" },
] as const;

/** Prominent homepage access to SMART ODR, SCORES 2.0, and core statutory pages. */
export function RedressalStrip() {
  const { regulatoryLinks } = clientConfig;

  const portalCards = [
    {
      title: "SEBI SMART ODR Portal",
      description:
        "If a dispute remains unresolved after exhausting direct and SCORES 2.0 redressal steps, investors may initiate online conciliation and arbitration through SEBI's SMART ODR platform.",
      href: regulatoryLinks.smartOdr,
      linkLabel: "Open SMART ODR Portal",
    },
    {
      title: "SEBI SCORES 2.0 Portal",
      description:
        "Please first contact the Research Analyst directly (21-calendar-day resolution commitment). If unresolved or dissatisfied, lodge a formal grievance on SEBI's SCORES 2.0 portal.",
      href: regulatoryLinks.scores,
      linkLabel: "Open SEBI SCORES 2.0",
    },
  ] as const;

  return (
    <section
      aria-labelledby="redressal-portals-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase print:text-slate-700">
            Investor Protection &amp; Dispute Resolution
          </p>
          <h2
            id="redressal-portals-heading"
            className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          >
            Direct Access to Regulatory Portals &amp; Disclosures
          </h2>
        </div>

        {/* Two Prominent External Portal Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {portalCards.map((portal) => (
            <article
              key={portal.title}
              className="print-avoid-break flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-6 print:bg-white"
            >
              <div>
                <h3 className="font-sans text-lg font-semibold text-slate-900">
                  {portal.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {portal.description}
                </p>
              </div>
              <div className="mt-5">
                <a
                  href={portal.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-sm text-sm font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <span>{portal.linkLabel}</span>
                  <ExternalLinkIcon />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* 4-Link Compliance Directory Strip */}
        <nav
          aria-label="Standalone compliance pages"
          className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {COMPLIANCE_DIRECTORY_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-[44px] items-center justify-center rounded-md border border-slate-200 bg-white px-3 py-3 text-center text-sm leading-snug font-medium text-blue-700 underline underline-offset-4 transition-colors duration-150 ease-out hover:border-slate-300 hover:bg-slate-50 hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

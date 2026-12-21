import Link from "next/link";
import { StatusBadge } from "@/components/ui/StatusBadge";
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

/** Two-column institutional hero pairing editorial identity with a registration dossier. */
export function HeroSection() {
  const { brand, regulatoryLinks } = clientConfig;

  const credentialRows = [
    {
      label: "Registered Name",
      value: brand.registeredName,
      mono: false,
      emphasize: false,
    },
    {
      label: "SEBI Registration No.",
      value: brand.sebiRegNo,
      mono: true,
      emphasize: true,
    },
    {
      label: "BSE (RAASB) Enlistment No.",
      value: brand.bseEnlistmentNo,
      mono: true,
      emphasize: false,
    },
    {
      label: "Registration Type",
      value: brand.registrationType,
      mono: false,
      emphasize: false,
    },
    {
      label: "Validity",
      value: brand.registrationValidity,
      mono: false,
      emphasize: false,
    },
  ] as const;

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Positioning & Primary Actions */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge variant="verified">
                SEBI-Registered Research Analyst
              </StatusBadge>
              {brand.isPartTimeRA ? (
                <StatusBadge variant="neutral">
                  Part-Time Research Analyst
                </StatusBadge>
              ) : null}
            </div>

            <h1 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              {brand.tradeName}
            </h1>

            <p className="mt-5 max-w-prose text-lg leading-8 text-slate-700">
              {brand.tagline} Published exclusively as general securities
              research for Indian equity markets, grounded in public filings and
              explicit risk disclosures.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/pricing"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 ease-out hover:bg-[#163A5C] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none print:border print:border-slate-900 print:bg-white print:text-slate-900"
              >
                View Research Plans &amp; Fees
              </Link>
              <Link
                href="/disclosures"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Regulatory Disclosures
              </Link>
            </div>

            <p className="mt-5 max-w-prose text-sm leading-6 text-slate-600">
              Research Analyst (INH) scope only: non-personalized general
              securities research. We do not offer personalized investment
              advice, portfolio management, or trade execution.
            </p>
          </div>

          {/* Right Column: Regulatory Credentials Dossier */}
          <div className="min-w-0 lg:col-span-5">
            <div className="print-avoid-break rounded-lg border border-slate-200 bg-[#FAF9F6] p-6 print:bg-white">
              <h2 className="border-b border-slate-200 pb-3 text-xs font-semibold tracking-widest text-slate-700 uppercase">
                Official Registration Particulars
              </h2>

              <dl className="divide-y divide-slate-200">
                {credentialRows.map((row) => (
                  <div key={row.label} className="py-3">
                    <dt className="text-xs font-medium tracking-wide text-slate-600 uppercase">
                      {row.label}
                    </dt>
                    <dd
                      className={`mt-1 text-sm leading-6 break-words ${
                        row.mono ? "font-mono tabular-nums" : ""
                      } ${
                        row.emphasize
                          ? "font-semibold text-[#0F2942] print:text-slate-900"
                          : row.mono
                            ? "font-semibold text-slate-900"
                            : "text-slate-900"
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-slate-200 pt-4 text-sm">
                <Link
                  href="/investor-charter"
                  className="inline-flex min-h-[44px] items-center rounded-sm font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  Investor Charter
                </Link>
                <a
                  href={regulatoryLinks.sebiCheck}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-sm font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <span>Verify via SEBI Check</span>
                  <ExternalLinkIcon />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

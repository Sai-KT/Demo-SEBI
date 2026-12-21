import { StatusBadge } from "@/components/ui/StatusBadge";
import { StatutoryCallout } from "@/components/ui/StatutoryCallout";
import { clientConfig } from "@/config/clientConfig";

interface AnatomyItem {
  label: string;
  title: string;
  detail: string;
}

const REPORT_ANATOMY: readonly AnatomyItem[] = [
  {
    label: "Section 01",
    title: "Business & Industry Overview",
    detail:
      "Revenue drivers, operating segments, competitive positioning, and regulatory environment drawn from public filings.",
  },
  {
    label: "Section 02",
    title: "Core Fundamental Thesis",
    detail:
      "Capital allocation track record, balance sheet structure, earnings quality indicators, and key fundamental monitorables.",
  },
  {
    label: "Section 03",
    title: "Key Risk Factors & Downside Scenarios",
    detail:
      "Demand cyclicality, input-cost and margin sensitivity, concentration exposure, and governance considerations.",
  },
  {
    label: "Section 04",
    title: "Mandatory SEBI Disclosures",
    detail:
      "Analyst holding and conflict-of-interest status, research independence statement, and standard securities market risk disclaimers.",
  },
];

/** Editorial mock cover/summary sheet illustrating report structure with strictly fictional placeholders. */
export function SampleReportPreview() {
  const { brand } = clientConfig;

  return (
    <section
      aria-labelledby="report-anatomy-heading"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase print:text-slate-700">
            Report Anatomy
          </p>
          <h2
            id="report-anatomy-heading"
            className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          >
            Illustrative Research Report Format
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-700">
            Every published note follows a consistent structure covering
            business fundamentals, explicit risk factors, and statutory
            disclosures.
          </p>
        </div>

        {/* Institutional Document Sheet */}
        <div className="print-avoid-break mx-auto mt-10 max-w-4xl overflow-hidden rounded-lg border border-slate-300 bg-white">
          {/* Top Document Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0F2942] px-6 py-4 text-white print:border-b print:border-slate-300 print:bg-white print:text-slate-900">
            <div className="min-w-0">
              <p className="font-serif text-base font-semibold text-white print:text-slate-900">
                {brand.tradeName}
              </p>
              <p className="font-mono text-xs text-slate-200 tabular-nums print:text-slate-700">
                SEBI Reg. No.: {brand.sebiRegNo}
              </p>
            </div>
            <StatusBadge variant="demo" className="whitespace-normal">
              Illustrative Format Only — Not a Recommendation
            </StatusBadge>
          </div>

          {/* Fictional Entity Header */}
          <div className="border-b border-slate-200 bg-[#FAF9F6] px-6 py-5 print:bg-white">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                  Placeholder Subject Entity
                </p>
                <p className="mt-1 font-serif text-xl font-semibold break-words text-slate-900">
                  Sample Industrial Components Ltd. (Fictional Placeholder)
                </p>
              </div>
              <dl className="grid shrink-0 grid-cols-1 gap-2 text-sm sm:text-right">
                <div>
                  <dt className="inline text-slate-600">Sector: </dt>
                  <dd className="inline font-medium text-slate-900">
                    Capital Goods — Illustrative Example
                  </dd>
                </div>
                <div>
                  <dt className="inline text-slate-600">Report Type: </dt>
                  <dd className="inline font-medium text-slate-900">
                    Initiating Coverage Format
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* 2x2 Report Anatomy Grid */}
          <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="divide-y divide-slate-200">
              {REPORT_ANATOMY.slice(0, 2).map((item) => (
                <div key={item.label} className="p-6">
                  <p className="font-mono text-xs font-semibold tracking-wide text-slate-600 uppercase">
                    {item.label}
                  </p>
                  <h3 className="mt-1.5 font-sans text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
            <div className="divide-y divide-slate-200">
              {REPORT_ANATOMY.slice(2, 4).map((item) => (
                <div key={item.label} className="p-6">
                  <p className="font-mono text-xs font-semibold tracking-wide text-slate-600 uppercase">
                    {item.label}
                  </p>
                  <h3 className="mt-1.5 font-sans text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Document Notice Footer */}
          <div className="border-t border-slate-200 bg-slate-50 p-5 print:bg-white">
            <StatutoryCallout>
              <p>
                This preview illustrates document structure only and does not
                constitute a recommendation to buy, sell, or hold any security.
              </p>
            </StatutoryCallout>
          </div>
        </div>
      </div>
    </section>
  );
}

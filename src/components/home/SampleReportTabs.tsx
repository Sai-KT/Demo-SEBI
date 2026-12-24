"use client";

import type { CSSProperties, KeyboardEvent } from "react";
import { useRef, useState } from "react";

type SpecimenTabId = "cover" | "appendix";

const SPECIMEN_TABS: readonly {
  id: SpecimenTabId;
  tabId: string;
  panelId: string;
  label: string;
}[] = [
  {
    id: "cover",
    tabId: "specimen-tab-cover",
    panelId: "specimen-panel-cover",
    label: "Research Note Cover",
  },
  {
    id: "appendix",
    tabId: "specimen-tab-appendix",
    panelId: "specimen-panel-appendix",
    label: "Reg. 19 Disclosure Appendix",
  },
];

const COVER_METADATA = [
  { label: "Format", value: "Fundamental Equity Note" },
  { label: "Horizon", value: "Multi-Year" },
  { label: "Dissemination", value: "Simultaneous" },
] as const;

const GOVERNANCE_STAGES = [
  { step: "01", label: "Public Filings", detail: "Exchange & annual reports" },
  { step: "02", label: "Financial Review", detail: "Business & balance sheet" },
  {
    step: "03",
    label: "Risk & Conflict Check",
    detail: "Downside & disclosures",
  },
  { step: "04", label: "Equal Release", detail: "Uniform subscriber archive" },
] as const;

const REPORT_ANATOMY = [
  {
    label: "01",
    title: "Business Overview",
    detail: "Revenue drivers, segments, and industry structure from filings.",
  },
  {
    label: "02",
    title: "Fundamental Thesis",
    detail: "Capital allocation, balance sheet, and earnings quality.",
  },
  {
    label: "03",
    title: "Key Risk Factors",
    detail: "Cyclicality, margin sensitivity, and governance risks.",
  },
  {
    label: "04",
    title: "SEBI Disclosures",
    detail: "Conflict status, independence, and standard risk warnings.",
  },
] as const;

const REG_19_CHECKLIST = [
  {
    index: "01",
    title: "Financial Interest Status",
    field: "Reg. 19(i)(a)",
    detail:
      "States whether the Research Analyst, entity, or relatives hold any financial interest in the subject company and the nature of that interest.",
  },
  {
    index: "02",
    title: "Ownership >= 1% Check",
    field: "Reg. 19(i)(b)",
    detail:
      "Discloses whether actual or beneficial ownership of 1% or more of the subject company's securities existed at the end of the preceding month.",
  },
  {
    index: "03",
    title: "Compensation & Subject-Company Independence",
    field: "Reg. 19(ii)–(iii)",
    detail:
      "Confirms receipt or non-receipt of compensation from the subject company for research, investment banking, or brokerage services in the past 12 months.",
  },
  {
    index: "04",
    title: "Analyst Certification",
    field: "Reg. 20 Attestation",
    detail:
      "Records the signed analyst declaration that views reflect independent judgment from public filings and are not influenced by subject-company compensation.",
  },
] as const;

/**
 * Accessible WAI-ARIA two-tab specimen body switching between the Research Note Cover
 * and the structural Reg. 19 Disclosure Appendix. Print always renders the cover overview.
 */
export function SampleReportTabs() {
  const [activeTab, setActiveTab] = useState<SpecimenTabId>("cover");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function activateByIndex(index: number) {
    const next = SPECIMEN_TABS[index];
    if (!next) {
      return;
    }
    setActiveTab(next.id);
    tabRefs.current[index]?.focus();
  }

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) {
    const lastIndex = SPECIMEN_TABS.length - 1;
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        activateByIndex(currentIndex === lastIndex ? 0 : currentIndex + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        activateByIndex(currentIndex === 0 ? lastIndex : currentIndex - 1);
        break;
      case "Home":
        event.preventDefault();
        activateByIndex(0);
        break;
      case "End":
        event.preventDefault();
        activateByIndex(lastIndex);
        break;
      default:
        break;
    }
  }

  return (
    <>
      <div
        role="tablist"
        aria-label="Research report specimen views"
        className="no-print flex flex-wrap border-b border-slate-200 bg-white px-4 sm:px-6"
      >
        {SPECIMEN_TABS.map((tab, index) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={tab.tabId}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={tab.panelId}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`inline-flex min-h-[44px] items-center border-b-2 px-3 py-2.5 text-sm font-medium transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:outline-none focus-visible:ring-inset sm:px-4 ${
                isActive
                  ? "border-b-[#B58D3D] text-[#0F2942]"
                  : "border-b-transparent text-slate-600 hover:border-b-slate-300 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Research Note Cover (always visible in @media print) */}
      <div
        id="specimen-panel-cover"
        role="tabpanel"
        aria-labelledby="specimen-tab-cover"
        tabIndex={0}
        className={`${
          activeTab === "cover" ? "block" : "hidden print:block"
        } focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-700`}
      >
        {/* 1-Row Institutional Metadata Strip */}
        <dl className="grid grid-cols-1 divide-y divide-slate-200 border-b border-slate-200 bg-white px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {COVER_METADATA.map((entry) => (
            <div
              key={entry.label}
              className="py-2.5 sm:px-4 sm:first:pl-0 sm:last:pr-0"
            >
              <dt className="font-mono text-[11px] tracking-[0.12em] text-slate-600 uppercase">
                {entry.label}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-slate-900">
                {entry.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Responsive 4-Stage Qualitative Governance Flow */}
        <div className="border-b border-slate-200 bg-white px-6 py-4">
          <ol
            aria-label="Four-stage research governance workflow"
            className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0"
          >
            {GOVERNANCE_STAGES.map((stage, index) => (
              <li
                key={stage.step}
                style={{ "--stage-delay": `${index * 130}ms` } as CSSProperties}
                className="specimen-stage flex flex-1 flex-col md:flex-row md:items-center"
              >
                <div className="flex-1 rounded-md border border-slate-200 bg-[#FAF9F6] px-3 py-2.5 print:bg-white">
                  <p className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0F2942] tabular-nums print:text-slate-900">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D] print:bg-slate-600"
                    />
                    <span>{stage.step}</span>
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-snug text-slate-900">
                    {stage.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-5 text-slate-600">
                    {stage.detail}
                  </p>
                </div>

                {index < GOVERNANCE_STAGES.length - 1 ? (
                  <>
                    <div
                      aria-hidden="true"
                      className="flex justify-center py-0.5 text-slate-400 md:hidden"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.6}
                        className="h-4 w-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M8 2.5v10m0 0-3-3m3 3 3-3"
                        />
                      </svg>
                    </div>
                    <div
                      aria-hidden="true"
                      className="hidden shrink-0 items-center px-1.5 text-slate-400 md:flex"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.6}
                        className="h-4 w-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.5 8h10m0 0-3-3m3 3-3 3"
                        />
                      </svg>
                    </div>
                  </>
                ) : null}
              </li>
            ))}
          </ol>
        </div>

        {/* 2x2 Concise Anatomy Grid */}
        <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="divide-y divide-slate-200">
            {REPORT_ANATOMY.slice(0, 2).map((item) => (
              <div key={item.label} className="px-6 py-5">
                <h3 className="flex items-baseline gap-2.5 text-base font-semibold text-slate-900">
                  <span className="font-mono text-xs text-slate-600 tabular-nums">
                    {item.label}
                  </span>
                  <span>{item.title}</span>
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-700">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
          <div className="divide-y divide-slate-200">
            {REPORT_ANATOMY.slice(2, 4).map((item) => (
              <div key={item.label} className="px-6 py-5">
                <h3 className="flex items-baseline gap-2.5 text-base font-semibold text-slate-900">
                  <span className="font-mono text-xs text-slate-600 tabular-nums">
                    {item.label}
                  </span>
                  <span>{item.title}</span>
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-700">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab 2: Reg. 19 Disclosure Appendix (screen-only tab; print shows Cover overview) */}
      <div
        id="specimen-panel-appendix"
        role="tabpanel"
        aria-labelledby="specimen-tab-appendix"
        tabIndex={0}
        className={`${
          activeTab === "appendix" ? "block print:hidden" : "hidden"
        } focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-700`}
      >
        <div className="border-b border-slate-200 bg-white px-6 py-3.5">
          <p className="text-sm leading-6 text-slate-700">
            Standard statutory appendix attached to each published research note
            under SEBI (Research Analysts) Regulations — structural fields only.
          </p>
        </div>

        <ul className="divide-y divide-slate-200 bg-white">
          {REG_19_CHECKLIST.map((item) => (
            <li
              key={item.index}
              className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-12 sm:items-start sm:gap-4"
            >
              <div className="flex items-center gap-2 sm:col-span-3">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D]"
                />
                <span className="font-mono text-xs font-semibold text-[#0F2942] tabular-nums">
                  {item.index}
                </span>
                <span className="font-mono text-[11px] text-slate-600">
                  {item.field}
                </span>
              </div>
              <div className="min-w-0 sm:col-span-9">
                <h3 className="text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

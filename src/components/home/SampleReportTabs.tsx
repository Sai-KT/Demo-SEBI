"use client";

import type { CSSProperties, KeyboardEvent } from "react";
import { useRef, useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { translations } from "@/data/translations";

type SpecimenTabId = "cover" | "appendix";

/**
 * Accessible WAI-ARIA two-tab specimen body switching between the Research Note Cover
 * and the structural Reg. 19 Disclosure Appendix. Print always renders the cover overview.
 */
export function SampleReportTabs() {
  const { lang } = useLanguage();
  const s = translations[lang].home.sampleReport;

  const specimenTabs: readonly {
    id: SpecimenTabId;
    tabId: string;
    panelId: string;
    label: string;
  }[] = [
    {
      id: "cover",
      tabId: "specimen-tab-cover",
      panelId: "specimen-panel-cover",
      label: s.tabCover,
    },
    {
      id: "appendix",
      tabId: "specimen-tab-appendix",
      panelId: "specimen-panel-appendix",
      label: s.tabAppendix,
    },
  ];

  const coverMetadata = [
    { label: s.metaFormatLabel, value: s.metaFormatValue },
    { label: s.metaHorizonLabel, value: s.metaHorizonValue },
    { label: s.metaDissemLabel, value: s.metaDissemValue },
  ] as const;

  const [activeTab, setActiveTab] = useState<SpecimenTabId>("cover");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function activateByIndex(index: number) {
    const next = specimenTabs[index];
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
    const lastIndex = specimenTabs.length - 1;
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
        aria-label={s.tabListAria}
        className="no-print flex flex-wrap border-b border-slate-200 bg-white px-4 sm:px-6"
      >
        {specimenTabs.map((tab, index) => {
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
              className={`inline-flex min-h-[44px] cursor-pointer items-center border-b-2 px-3 py-2.5 text-sm transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:outline-none focus-visible:ring-inset sm:px-4 ${
                isActive
                  ? "border-b-[#B58D3D] font-semibold text-[#0F2942]"
                  : "border-b-transparent font-medium text-slate-600 hover:border-b-slate-300 hover:bg-slate-50 hover:text-slate-900"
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
        <dl className="grid grid-cols-1 divide-y divide-slate-200 border-b border-slate-200 bg-white px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {coverMetadata.map((entry) => (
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

        <div className="border-b border-slate-200 bg-white px-6 py-4">
          <ol
            aria-label={s.workflowAria}
            className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0"
          >
            {s.stages.map((stage, index) => (
              <li
                key={stage.step}
                style={{ "--stage-delay": `${index * 130}ms` } as CSSProperties}
                className="specimen-stage flex flex-1 flex-col md:flex-row md:items-center"
              >
                <div className="flex-1 rounded-md border border-slate-200 bg-[#FAF9F6] px-3.5 py-3 print:bg-white">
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

                {index < s.stages.length - 1 ? (
                  <>
                    <div
                      aria-hidden="true"
                      className="flex justify-center py-0.5 text-slate-500 md:hidden"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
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
                      className="hidden shrink-0 items-center px-1.5 text-slate-500 md:flex"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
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

        <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="divide-y divide-slate-200">
            {s.anatomy.slice(0, 2).map((item) => (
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
            {s.anatomy.slice(2, 4).map((item) => (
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

      {/* Tab 2: Reg. 19 Disclosure Appendix */}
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
          <p className="text-sm leading-6 text-slate-700">{s.appendixIntro}</p>
        </div>

        <ul className="divide-y divide-slate-200 bg-white">
          {s.appendixItems.map((item) => (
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
                <span lang="en" className="font-mono text-[11px] text-slate-600">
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

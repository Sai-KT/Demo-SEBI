"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { translations } from "@/data/translations";
import type { FaqItem } from "@/types/config";

export interface FaqSectionProps {
  faqs: readonly FaqItem[];
}

function getFaqIdFromHash(
  hash: string,
  faqs: readonly FaqItem[],
): string | null {
  if (!hash.startsWith("#faq-")) {
    return null;
  }
  const candidate = hash.slice("#faq-".length);
  return faqs.some((item) => item.id === candidate) ? candidate : null;
}

/** Asymmetric editorial FAQ band using single-open native `<details>` with deep-link auto-expand. */
export function FaqSection({ faqs }: FaqSectionProps) {
  const { lang, isHindi } = useLanguage();
  const f = translations[lang].home.faq;
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    function syncFromHash() {
      const targetId = getFaqIdFromHash(window.location.hash, faqs);
      if (!targetId) {
        return;
      }
      setOpenId(targetId);
      requestAnimationFrame(() => {
        document
          .getElementById(`faq-${targetId}`)
          ?.scrollIntoView({ block: "start" });
      });
    }

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [faqs]);

  function toggleItem(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  function handleSummaryClick(
    event: MouseEvent<HTMLElement>,
    id: string,
  ) {
    event.preventDefault();
    toggleItem(id);
  }

  const linkClass =
    "inline-flex min-h-[44px] items-center rounded-sm text-sm font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 border-b border-slate-200 bg-[#FAF9F6] print:bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Rail */}
          <ScrollReveal
            delayMs={0}
            revealOnHashPrefix="#faq"
            className="min-w-0 lg:col-span-4"
          >
            <p className="flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] text-slate-600 uppercase">
              <span
                aria-hidden="true"
                className="h-0.5 w-8 shrink-0 bg-[#B58D3D] print:bg-slate-400"
              />
              <span>{f.eyebrow}</span>
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
            >
              {f.heading}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              {f.subtitle}
            </p>
            <div className="mt-4 flex flex-col items-start gap-1">
              <Link href="/disclosures" className={linkClass}>
                {f.readDisclosures}
              </Link>
              <Link href="/grievance-redressal" className={linkClass}>
                {f.viewMatrix}
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Open Hairline Accordion List */}
          <div className="min-w-0 lg:col-span-8">
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((item, index) => {
                const isOpen = openId === item.id;
                const localized = isHindi ? f.items[item.id] : undefined;
                const question = localized?.question ?? item.question;
                const answer = localized?.answer ?? item.answer;
                return (
                  <ScrollReveal
                    key={item.id}
                    delayMs={index * 110}
                    revealOnHashPrefix="#faq"
                  >
                    <details
                      id={`faq-${item.id}`}
                      open={isOpen}
                      className="group print-avoid-break scroll-mt-24"
                    >
                      <summary
                        onClick={(event) => handleSummaryClick(event, item.id)}
                        className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-5 text-left text-base font-medium text-slate-900 transition-colors duration-150 ease-out hover:text-[#0F2942] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none [&::-webkit-details-marker]:hidden"
                      >
                        <span className="font-serif text-lg font-semibold leading-snug">
                          {question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors duration-150 ease-out group-hover:border-[#0F2942] group-hover:text-[#0F2942] group-open:border-[#0F2942] group-open:text-[#0F2942] print:hidden"
                        >
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={1.5}
                            className="h-4 w-4 transition-transform duration-200 ease-out group-open:rotate-45 motion-reduce:transition-none"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M10 4.5v11M4.5 10h11"
                            />
                          </svg>
                        </span>
                      </summary>
                      <div className="faq-panel-animate max-w-prose pb-6 pr-8 text-sm leading-7 text-slate-700">
                        <p>{answer}</p>
                      </div>
                    </details>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

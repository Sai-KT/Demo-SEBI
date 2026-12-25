"use client";

import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { clientConfig } from "@/config/clientConfig";
import { translations } from "@/data/translations";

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

const LINK_CLASS =
  "inline-flex min-h-[44px] items-center rounded-sm text-sm font-medium text-blue-700 underline underline-offset-4 transition-colors duration-150 ease-out hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

/** Slim institutional redressal and portal strip flowing cleanly into the Footer. */
export function RedressalStrip() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const r = t.home.redressal;
  const { regulatoryLinks } = clientConfig;

  return (
    <section
      aria-labelledby="redressal-portals-heading"
      className="bg-white print:border-t print:border-slate-200"
    >
      <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-11 lg:px-8">
        <ScrollReveal
          delayMs={60}
          className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8"
        >
          <h2
            id="redressal-portals-heading"
            className="flex shrink-0 items-center gap-2.5 font-serif text-lg font-semibold text-slate-900"
          >
            <span
              aria-hidden="true"
              className="h-0.5 w-6 shrink-0 bg-[#B58D3D] print:bg-slate-400"
            />
            <span>{r.heading}</span>
          </h2>

          <nav
            aria-label={r.heading}
            className="flex flex-wrap items-center gap-x-6 gap-y-1"
          >
            <a
              href={regulatoryLinks.scores}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              <span lang="en">SEBI SCORES 2.0</span>
              <ExternalLinkIcon />
              <span className="sr-only">{t.opensInNewTab}</span>
            </a>
            <a
              href={regulatoryLinks.smartOdr}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              <span lang="en">SMART ODR</span>
              <ExternalLinkIcon />
              <span className="sr-only">{t.opensInNewTab}</span>
            </a>
            <Link href="/grievance-redressal" className={LINK_CLASS}>
              {r.matrixLink}
            </Link>
            <Link href="/complaints-data" className={LINK_CLASS}>
              {r.complaintsLink}
            </Link>
          </nav>
        </ScrollReveal>
      </div>
    </section>
  );
}

"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { MeridianCrest } from "@/components/ui/BrandLogo";
import { CopyButton } from "@/components/ui/CopyButton";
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
      className="ml-1 inline-block h-3.5 w-3.5 shrink-0 align-[-0.125em] transition-transform duration-200 ease-out group-hover:translate-x-0.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.25 3.75H3.75v8.5h8.5v-2.5M9.25 3.75h3v3M12.25 3.75 7.5 8.5"
      />
    </svg>
  );
}

const INR_FORMATTER = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

/** Calm editorial hero presenting core RA identity and statutory dossier above the fold. */
export function HeroSection() {
  const { lang } = useLanguage();
  const h = translations[lang].home.hero;
  const opensInNewTab = translations[lang].opensInNewTab;
  const { analystProfile, brand, payments, regulatoryLinks } = clientConfig;
  const trustItems = [
    h.trustBse,
    `₹${INR_FORMATTER.format(payments.feeCapInrPerYear)}${h.trustFeeCapSuffix}`,
    h.trustUpi,
  ] as const;

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Crisp Identity Eyebrow, Headline, One-Line Subtitle & Two Buttons */}
          <div className="min-w-0 lg:col-span-6 lg:border-r lg:border-slate-200 lg:pr-10">
            <div
              className="editorial-fade-up space-y-1 font-mono text-xs tracking-[0.14em] uppercase"
              style={{ "--enter-delay": "0ms" } as CSSProperties}
            >
              <p className="flex items-center gap-2.5 font-semibold text-slate-900">
                <span
                  aria-hidden="true"
                  className="editorial-brass-draw h-0.5 w-6 shrink-0 bg-[#B58D3D] print:bg-slate-400"
                />
                <span>{brand.tradeName}</span>
              </p>
              <p className="pl-[34px] text-slate-600">{h.roleLabel}</p>
            </div>

            <h1
              className="editorial-fade-up mt-6 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[3.15rem] lg:leading-[1.09]"
              style={{ "--enter-delay": "180ms" } as CSSProperties}
            >
              {h.h1Prefix}
              <em className="font-serif font-semibold italic">{h.h1Em}</em>
              {h.h1Suffix}
            </h1>

            <p
              className="editorial-fade-up mt-5 max-w-lg text-base leading-7 text-slate-700 sm:text-lg sm:leading-8"
              style={{ "--enter-delay": "380ms" } as CSSProperties}
            >
              {h.subtitle}
            </p>

            <div
              className="editorial-fade-up mt-8 flex flex-wrap items-center gap-3"
              style={{ "--enter-delay": "380ms" } as CSSProperties}
            >
              <Link
                href="/pricing"
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-out hover:bg-[#163A5C] hover:shadow-sm active:translate-y-px focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none print:border print:border-slate-900 print:bg-white print:text-slate-900 print:shadow-none"
              >
                {h.primaryCta}
              </Link>
              <Link
                href="/investor-charter"
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-[color,background-color,border-color,transform] duration-200 ease-out hover:border-slate-400 hover:bg-slate-50 active:translate-y-px focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {h.secondaryCta}
              </Link>
            </div>

            <ul
              aria-label={lang === "hi" ? "प्रमुख विनियामक सुरक्षा उपाय" : "Key regulatory safeguards"}
              className="editorial-fade-up mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 pt-5 font-mono text-[11px] tracking-[0.08em] text-slate-600 uppercase"
              style={{ "--enter-delay": "480ms" } as CSSProperties}
            >
              {trustItems.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D] print:bg-slate-500"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Institutional Verification Certificate Dossier */}
          <div
            className="editorial-card-enter min-w-0 lg:col-span-6"
            style={{ "--enter-delay": "560ms" } as CSSProperties}
          >
            <div className="paper-elevation print-avoid-break overflow-hidden rounded-lg border border-slate-300 bg-[#FAF9F6] print:bg-white">
              <div className="flex items-center justify-between gap-3 border-b-2 border-[#B58D3D] bg-[#0F2942] px-5 py-3.5 text-white sm:px-6 print:border-b print:border-slate-900 print:bg-white print:text-slate-900">
                <h2 className="font-mono text-xs font-semibold tracking-[0.14em] uppercase">
                  {h.dossierTitle}
                </h2>
                {!brand.logoPath ? (
                  <MeridianCrest
                    tone="dark"
                    sizePx={18}
                    className="hidden sm:block"
                  />
                ) : null}
              </div>

              <dl className="divide-y divide-slate-200">
                <div className="px-5 py-3 sm:px-6">
                  <dt className="font-mono text-[11px] font-medium tracking-[0.1em] text-slate-600 uppercase">
                    {h.principalAnalyst}
                  </dt>
                  <dd className="mt-0.5">
                    <span
                      lang="en"
                      className="block font-serif text-base font-semibold leading-6 text-[#0F2942] print:text-slate-900"
                    >
                      {analystProfile.name}
                    </span>
                    <span
                      lang="en"
                      className="block text-xs leading-5 text-slate-600"
                    >
                      {analystProfile.role}
                    </span>
                  </dd>
                </div>

                <div className="px-5 py-2.5 sm:px-6">
                  <dt className="font-mono text-[11px] font-medium tracking-[0.1em] text-slate-600 uppercase">
                    {h.registeredName}
                  </dt>
                  <dd
                    lang="en"
                    className="mt-0.5 text-sm leading-5 font-medium break-words text-slate-900"
                  >
                    {brand.registeredName}
                  </dd>
                </div>

                <div className="px-5 py-2.5 sm:px-6">
                  <dt className="font-mono text-[11px] font-medium tracking-[0.1em] text-slate-600 uppercase">
                    {h.tradeName}
                  </dt>
                  <dd
                    lang="en"
                    className="mt-0.5 text-sm leading-5 break-words text-slate-900"
                  >
                    {brand.tradeName}
                  </dd>
                </div>

                {/* Highlighted Registration Number Field */}
                <div className="bg-white px-5 py-2.5 sm:px-6">
                  <dt className="font-mono text-[11px] font-semibold tracking-[0.1em] text-slate-600 uppercase">
                    {h.sebiRegNo}
                  </dt>
                  <dd className="mt-0.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-base leading-6 font-semibold break-all text-[#0F2942] tabular-nums print:text-slate-900">
                      {brand.sebiRegNo}
                    </span>
                    <CopyButton
                      value={brand.sebiRegNo}
                      label={h.copy}
                      copiedLabel={h.copied}
                      ariaLabel={`${h.copy} ${h.sebiRegNo} ${brand.sebiRegNo}`}
                    />
                  </dd>
                </div>

                <div className="grid grid-cols-1 divide-y divide-slate-200 px-5 sm:grid-cols-12 sm:divide-x sm:divide-y-0 sm:px-6">
                  <div className="py-2.5 sm:col-span-5 sm:pr-4">
                    <dt className="font-mono text-[11px] font-medium tracking-[0.1em] text-slate-600 uppercase">
                      {h.registrationType}
                    </dt>
                    <dd className="mt-0.5 text-sm leading-5 font-medium text-slate-900">
                      <span lang="en">{brand.registrationType}</span>
                      {brand.isPartTimeRA ? (
                        <span className="block text-xs font-normal text-slate-600">
                          {h.partTimeRa}
                        </span>
                      ) : null}
                    </dd>
                  </div>
                  <div className="py-2.5 sm:col-span-7 sm:pl-4">
                    <dt className="font-mono text-[11px] font-medium tracking-[0.1em] text-slate-600 uppercase">
                      {h.validity}
                    </dt>
                    <dd
                      lang="en"
                      className="mt-0.5 text-xs leading-5 text-slate-800"
                    >
                      {brand.registrationValidity}
                    </dd>
                  </div>
                </div>

                <div className="px-5 py-2.5 sm:px-6">
                  <dt className="font-mono text-[11px] font-medium tracking-[0.1em] text-slate-600 uppercase">
                    {h.bseEnlistment}
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm leading-5 font-semibold text-slate-900 tabular-nums">
                    {brand.bseEnlistmentNo}
                  </dd>
                </div>
              </dl>

              <div className="no-print flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-slate-200 bg-white px-5 py-1.5 text-sm sm:px-6">
                <a
                  href={regulatoryLinks.sebiCheck}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center rounded-sm font-medium text-blue-700 underline underline-offset-4 transition-colors duration-200 ease-out hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <span>{h.verifySebiCheck}</span>
                  <ExternalLinkIcon />
                  <span className="sr-only">{opensInNewTab}</span>
                </a>
                <Link
                  href="/contact#channel-verifier"
                  className="inline-flex min-h-[44px] items-center rounded-sm font-medium text-blue-700 underline underline-offset-4 transition-colors duration-200 ease-out hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  {h.verifyChannels}
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center rounded-sm font-medium text-blue-700 underline underline-offset-4 transition-colors duration-200 ease-out hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  {h.officialContact}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

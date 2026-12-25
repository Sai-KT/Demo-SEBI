"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { clientConfig } from "@/config/clientConfig";
import { sebiStaticTexts } from "@/data/sebiStaticTexts";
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

const FOOTER_LINK_CLASS =
  "inline-flex items-center rounded-sm text-sm leading-6 text-slate-200 underline decoration-slate-400/70 underline-offset-4 transition-colors duration-150 ease-out hover:text-white hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2942] print:text-slate-900 print:decoration-slate-500";

const COMPACT_LINK_CLASS =
  "inline-flex min-h-[44px] items-center rounded-sm text-xs text-slate-300 underline-offset-4 transition-colors duration-150 ease-out hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2942]";

/** Route-aware bilingual institutional footer: full 4-column directory on `/`, slim colophon bar on inner routes. */
export function Footer() {
  const pathname = usePathname() ?? "/";
  const { lang, isHindi } = useLanguage();
  const t = translations[lang];
  const f = t.footer;

  const noGuaranteeText = isHindi
    ? t.disclaimers.noGuaranteeText
    : sebiStaticTexts.verbatimNoGuaranteeDisclaimer;
  const riskWarningText = isHindi
    ? t.disclaimers.riskWarningText
    : sebiStaticTexts.standardMarketRiskWarning;

  if (pathname !== "/") {
    const compactLinks = [
      { label: f.links.home, href: "/" },
      { label: f.links.contactShort, href: "/contact" },
      { label: f.links.disclosuresShort, href: "/disclosures" },
      { label: f.links.termsShort, href: "/terms" },
      { label: f.links.privacyShort, href: "/privacy-policy" },
    ] as const;

    return (
      <footer className="border-t-2 border-t-[#B58D3D] bg-[#0F2942] text-white print:border-t print:border-slate-300 print:bg-white print:text-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p className="text-xs leading-5 text-slate-200 print:text-slate-900">
              © {clientConfig.brand.tradeName} · SEBI Reg:{" "}
              <span className="font-mono tabular-nums">
                {clientConfig.brand.sebiRegNo}
              </span>
            </p>
            <nav
              aria-label={isHindi ? "फुटर त्वरित लिंक" : "Footer quick links"}
              className="no-print flex flex-wrap items-center gap-x-5 gap-y-0"
            >
              {compactLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={COMPACT_LINK_CLASS}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="print-avoid-break border-t border-white/15 bg-[#0B1F33] print:border-slate-300 print:bg-white">
          <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
            <p className="text-xs leading-5 text-slate-200 print:text-slate-900">
              {noGuaranteeText} {riskWarningText}
            </p>
          </div>
        </div>
      </footer>
    );
  }

  const complianceOfficer = clientConfig.escalationMatrix.find(
    (row) => row.designation === "Compliance Officer",
  );
  const telHref = `tel:${clientConfig.contact.phone.replace(/[^+\d]/g, "")}`;

  const serviceLinks = [
    { label: f.links.home, href: "/" },
    { label: f.links.plansFees, href: "/pricing" },
    { label: f.links.researchBriefs, href: "/research" },
    { label: f.links.onboardingRequest, href: "/pricing#onboarding" },
    { label: f.links.contactUs, href: "/contact" },
  ] as const;

  const complianceLinks = [
    { label: f.links.investorCharter, href: "/investor-charter" },
    { label: f.links.complaintsData, href: "/complaints-data" },
    { label: f.links.grievanceRedressal, href: "/grievance-redressal" },
    { label: f.links.disclosuresAudit, href: "/disclosures" },
  ] as const;

  const externalLinks = [
    { label: "SEBI SCORES 2.0", href: clientConfig.regulatoryLinks.scores },
    { label: "SMART ODR Portal", href: clientConfig.regulatoryLinks.smartOdr },
    {
      label: f.links.sebiCheck,
      href: clientConfig.regulatoryLinks.sebiCheck,
    },
    {
      label: f.links.sebiRegister,
      href: clientConfig.regulatoryLinks.sebiRegister,
    },
    {
      label: f.links.bseRaasb,
      href: clientConfig.regulatoryLinks.bseRaasb,
    },
  ] as const;

  return (
    <footer className="border-t-2 border-t-[#B58D3D] bg-[#0F2942] text-white print:border-t print:border-slate-300 print:bg-white print:text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Identity & Registered Contact Block */}
          <div className="space-y-3.5 sm:col-span-2 lg:col-span-5 lg:pr-6">
            <div>
              <BrandLogo surface="dark" showRegNo={false} size="footer" />
              <p className="mt-2.5 text-sm leading-6 text-slate-200 print:text-slate-700">
                {f.registeredName}
                <span lang="en">{clientConfig.brand.registeredName}</span>
              </p>
              {clientConfig.brand.isPartTimeRA ? (
                <p className="mt-1 inline-block rounded border border-white/30 px-2 py-0.5 text-xs font-medium text-white print:border-slate-400 print:text-slate-900">
                  {f.partTimeBadge}
                </p>
              ) : null}
            </div>

            <dl className="space-y-1.5 text-sm leading-6 text-slate-200 print:text-slate-800">
              <div>
                <dt className="inline font-semibold text-white print:text-slate-900">
                  {f.sebiRegNo}
                </dt>
                <dd className="inline font-mono tabular-nums">
                  {clientConfig.brand.sebiRegNo}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-white print:text-slate-900">
                  {f.bseEnlistmentNo}
                </dt>
                <dd className="inline font-mono tabular-nums">
                  {clientConfig.brand.bseEnlistmentNo}
                </dd>
              </div>
              {complianceOfficer ? (
                <div>
                  <dt className="inline font-semibold text-white print:text-slate-900">
                    {f.complianceOfficer}
                  </dt>
                  <dd className="inline" lang="en">
                    {complianceOfficer.contactPerson}
                  </dd>
                </div>
              ) : null}
            </dl>

            <address className="space-y-1 text-sm leading-6 text-slate-200 not-italic print:text-slate-800">
              <p lang="en">{clientConfig.contact.officeAddress}</p>
              <p>
                {f.phone}
                <a href={telHref} className={FOOTER_LINK_CLASS}>
                  {clientConfig.contact.phone}
                </a>
              </p>
              <p>
                {f.email}
                <a
                  href={`mailto:${clientConfig.contact.email}`}
                  className={`${FOOTER_LINK_CLASS} break-all`}
                >
                  {clientConfig.contact.email}
                </a>
              </p>
              <p className="text-slate-200 print:text-slate-700">
                {f.hours}
                <span lang="en">{clientConfig.contact.workingHours}</span>
              </p>
            </address>
          </div>

          {/* Column 1: Services */}
          <nav aria-label={f.servicesHeading} className="lg:col-span-2">
            <h2 className="border-b border-white/15 pb-2 font-mono text-xs font-semibold tracking-[0.12em] text-white uppercase print:border-slate-300 print:text-slate-900">
              {f.servicesHeading}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={FOOTER_LINK_CLASS}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 2: Regulatory Compliance */}
          <nav aria-label={f.complianceHeading} className="lg:col-span-2">
            <h2 className="border-b border-white/15 pb-2 font-mono text-xs font-semibold tracking-[0.12em] text-white uppercase print:border-slate-300 print:text-slate-900">
              {f.complianceHeading}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {complianceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={FOOTER_LINK_CLASS}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Legal & Accessibility */}
          <nav aria-label={f.legalHeading} className="lg:col-span-3">
            <h2 className="border-b border-white/15 pb-2 font-mono text-xs font-semibold tracking-[0.12em] text-white uppercase print:border-slate-300 print:text-slate-900">
              {f.legalHeading}
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/accessibility" className={FOOTER_LINK_CLASS}>
                  {f.links.accessibilityStatement}
                </Link>
              </li>
              <li>
                <Link href="/terms" className={FOOTER_LINK_CLASS}>
                  {f.links.termsOfUse}
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className={FOOTER_LINK_CLASS}>
                  {f.links.privacyPolicy}
                </Link>
              </li>
              {externalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={FOOTER_LINK_CLASS}
                  >
                    <span>{link.label}</span>
                    <ExternalLinkIcon />
                    <span className="sr-only">{t.opensInNewTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Full-Width Statutory Disclaimer Strip */}
        <div className="print-avoid-break mt-10 space-y-3 border-t border-white/15 pt-7 print:border-slate-300">
          <p className="text-sm leading-6 text-slate-100 print:text-slate-900">
            <strong className="font-semibold text-white print:text-slate-900">
              {t.disclaimers.noGuaranteeLabel}
            </strong>
            {noGuaranteeText}
          </p>
          <p className="text-sm leading-6 text-slate-100 print:text-slate-900">
            <strong className="font-semibold text-white print:text-slate-900">
              {t.disclaimers.riskWarningLabel}
            </strong>
            {riskWarningText}
          </p>
        </div>
      </div>

      {/* Deep Ink Colophon Band */}
      <div className="border-t border-white/15 bg-[#0B1F33] print:border-slate-300 print:bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 text-xs leading-5 text-slate-200 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 print:text-slate-700">
          <p>
            © {clientConfig.brand.tradeName}. {f.rightsReserved}
          </p>
          <p>
            {f.validityLabel}
            <span lang="en">{clientConfig.brand.registrationValidity}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

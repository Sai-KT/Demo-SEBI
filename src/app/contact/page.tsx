import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/compliance/PrintButton";
import { ContactForm } from "@/components/contact/ContactForm";
import { T } from "@/components/i18n/TranslatedText";
import { CopyButton } from "@/components/ui/CopyButton";
import { OfficialChannelVerifier } from "@/components/ui/OfficialChannelVerifier";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatutoryCallout } from "@/components/ui/StatutoryCallout";
import { clientConfig } from "@/config/clientConfig";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Official registered office address, SEBI registration details, designated statutory officers, and general inquiry desk for ${clientConfig.brand.tradeName}.`,
};

const INLINE_LINK_CLASS =
  "rounded-sm text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

function toTelHref(value: string): string {
  return `tel:${value.replace(/[^+\d]/g, "")}`;
}

function isLinkableValue(value: string): boolean {
  const trimmed = value.trim();
  return Boolean(trimmed) && !/^not applicable/i.test(trimmed);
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

/** Institutional Contact Us page pulling 100% of identity and contact data from `clientConfig`. */
export default function ContactPage() {
  const {
    accessibility,
    brand,
    contact,
    escalationMatrix,
    isDemoMode,
    regulatoryLinks,
  } = clientConfig;

  const customerCareRow = escalationMatrix.find(
    (row) => row.designation === "Customer Care",
  );
  const complianceOfficerRow = escalationMatrix.find(
    (row) => row.designation === "Compliance Officer",
  );
  const principalOfficerRow = escalationMatrix.find(
    (row) => row.designation === "Principal Officer",
  );

  const sharedComplianceContact =
    complianceOfficerRow &&
    principalOfficerRow &&
    complianceOfficerRow.contactNo === principalOfficerRow.contactNo &&
    complianceOfficerRow.email === principalOfficerRow.email;

  return (
    <>
      <PageHeader
        i18nKey="contact"
        eyebrow="Official Contact Directory"
        title="Contact & Official Channels"
        description="Registered office details, designated statutory officers, and general inquiry desk."
        metaSlot={<PrintButton i18nKey="default" label="Print / Save Clean Copy" />}
      />

      {/* Section 1: Registered Office & Official Contact Channels (White Band) */}
      <section
        aria-labelledby="registered-office-heading"
        className="border-b border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Rail: Statutory Entity Identity (Paragraph 11.2(i) prominence) */}
            <ScrollReveal delayMs={0} className="min-w-0 lg:col-span-4">
              <p className="flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] text-slate-600 uppercase">
                <span
                  aria-hidden="true"
                  className="h-0.5 w-8 shrink-0 bg-[#B58D3D] print:bg-slate-400"
                />
                <span>
                  <T en="Statutory Identity" hi="वैधानिक पहचान" />
                </span>
              </p>
              <h2
                id="registered-office-heading"
                className="mt-3 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
              >
                <T
                  en="Registered Office & Official Contact Channels"
                  hi="पंजीकृत कार्यालय एवं आधिकारिक संपर्क माध्यम"
                />
              </h2>

              <dl className="print-avoid-break mt-7 divide-y divide-slate-200 border-y border-slate-200 text-sm">
                <div className="py-3.5">
                  <dt className="font-mono text-xs tracking-[0.12em] text-slate-600 uppercase">
                    Registered Name
                  </dt>
                  <dd className="mt-1 leading-6 font-medium text-slate-900">
                    {brand.registeredName}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-mono text-xs tracking-[0.12em] text-slate-600 uppercase">
                    Trade Name
                  </dt>
                  <dd className="mt-1 leading-6 text-slate-800">
                    {brand.tradeName}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-mono text-xs tracking-[0.12em] text-slate-600 uppercase">
                    SEBI Registration No.
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-[#0F2942] tabular-nums print:text-slate-900">
                      {brand.sebiRegNo}
                    </span>
                    <CopyButton
                      value={brand.sebiRegNo}
                      ariaLabel={`Copy SEBI Registration Number ${brand.sebiRegNo}`}
                    />
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-mono text-xs tracking-[0.12em] text-slate-600 uppercase">
                    BSE (RAASB) Enlistment No.
                  </dt>
                  <dd className="mt-1 font-mono leading-6 font-semibold text-slate-900 tabular-nums">
                    {brand.bseEnlistmentNo}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-mono text-xs tracking-[0.12em] text-slate-600 uppercase">
                    Registration Validity
                  </dt>
                  <dd className="mt-1 leading-6 text-slate-700">
                    {brand.registrationValidity}
                  </dd>
                </div>
              </dl>
            </ScrollReveal>

            {/* Right Column: Official Contact Ledger */}
            <ScrollReveal delayMs={120} className="min-w-0 lg:col-span-8 lg:pt-9">
              <address className="not-italic">
                <dl className="divide-y divide-slate-200 border-y border-slate-200">
                  <div className="print-avoid-break grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <dt className="font-mono text-xs tracking-[0.12em] text-slate-600 uppercase sm:col-span-4">
                      Registered Office Address
                    </dt>
                    <dd className="min-w-0 text-base leading-7 text-slate-900 sm:col-span-8">
                      {contact.officeAddress}
                    </dd>
                  </div>

                  <div className="print-avoid-break grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-center sm:gap-6">
                    <dt className="font-mono text-xs tracking-[0.12em] text-slate-600 uppercase sm:col-span-4">
                      Official Email
                    </dt>
                    <dd className="flex min-w-0 flex-wrap items-center justify-between gap-2 sm:col-span-8">
                      <a
                        href={`mailto:${contact.email}`}
                        className={`text-base font-medium break-all ${INLINE_LINK_CLASS}`}
                      >
                        {contact.email}
                      </a>
                      <CopyButton
                        value={contact.email}
                        ariaLabel={`Copy official email address ${contact.email}`}
                      />
                    </dd>
                  </div>

                  <div className="print-avoid-break grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-center sm:gap-6">
                    <dt className="font-mono text-xs tracking-[0.12em] text-slate-600 uppercase sm:col-span-4">
                      Official Telephone
                    </dt>
                    <dd className="flex min-w-0 flex-wrap items-center justify-between gap-2 sm:col-span-8">
                      <a
                        href={toTelHref(contact.phone)}
                        className={`font-mono text-base font-medium tabular-nums ${INLINE_LINK_CLASS}`}
                      >
                        {contact.phone}
                      </a>
                      <CopyButton
                        value={contact.phone}
                        ariaLabel={`Copy official telephone number ${contact.phone}`}
                      />
                    </dd>
                  </div>

                  <div className="print-avoid-break grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <dt className="font-mono text-xs tracking-[0.12em] text-slate-600 uppercase sm:col-span-4">
                      Working Hours
                    </dt>
                    <dd className="min-w-0 text-base leading-7 text-slate-800 sm:col-span-8">
                      {contact.workingHours}
                    </dd>
                  </div>
                </dl>
              </address>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 2: Official Channel & Impersonation Verifier (#FAF9F6 Band) */}
      <section
        id="channel-verifier"
        aria-labelledby="contact-channel-verifier-heading"
        className="scroll-mt-24 border-b border-slate-200 bg-[#FAF9F6] print:bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <ScrollReveal>
            <OfficialChannelVerifier
              idPrefix="contact"
              headingLevel="h2"
              reportLinkMode="mailto"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3: Designated Statutory Officers (White Band) */}
      <section
        aria-labelledby="statutory-officers-heading"
        className="border-b border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <ScrollReveal delayMs={0} className="max-w-2xl">
            <p className="flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] text-slate-600 uppercase">
              <span
                aria-hidden="true"
                className="h-0.5 w-8 shrink-0 bg-[#B58D3D] print:bg-slate-400"
              />
              <span>
                <T en="Accountability Directory" hi="जवाबदेही निर्देशिका" />
              </span>
            </p>
            <h2
              id="statutory-officers-heading"
              className="mt-3 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
            >
              <T
                en="Designated Statutory Officers"
                hi="नामित वैधानिक अधिकारी"
              />
            </h2>
            <p className="mt-2.5 text-sm leading-6 text-slate-700">
              See all five levels in our{" "}
              <Link href="/grievance-redressal" className={INLINE_LINK_CLASS}>
                Grievance Redressal Matrix
              </Link>
              .
            </p>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-10 border-t border-slate-300 pt-8 lg:grid-cols-3 lg:gap-0">
            {/* Officer 1: Client Support / Customer Care */}
            <ScrollReveal
              delayMs={0}
              className="print-avoid-break min-w-0 lg:pr-8"
            >
              <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#0F2942] tabular-nums uppercase print:text-slate-900">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D] print:bg-slate-500"
                />
                <span>01</span>
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-slate-900">
                Client Support / Customer Care
              </h3>
              {customerCareRow ? (
                <dl className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
                  <div>
                    <dt className="font-medium text-slate-900">
                      Contact Person
                    </dt>
                    <dd>{customerCareRow.contactPerson}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-slate-900">Telephone</dt>
                    <dd>
                      {isLinkableValue(customerCareRow.contactNo) ? (
                        <a
                          href={toTelHref(customerCareRow.contactNo)}
                          className={`font-mono tabular-nums ${INLINE_LINK_CLASS}`}
                        >
                          {customerCareRow.contactNo}
                        </a>
                      ) : (
                        customerCareRow.contactNo
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-slate-900">Email</dt>
                    <dd>
                      {isLinkableValue(customerCareRow.email) ? (
                        <a
                          href={`mailto:${customerCareRow.email}`}
                          className={`break-all ${INLINE_LINK_CLASS}`}
                        >
                          {customerCareRow.email}
                        </a>
                      ) : (
                        customerCareRow.email
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-slate-900">Hours</dt>
                    <dd>{customerCareRow.workingHours}</dd>
                  </div>
                </dl>
              ) : null}
            </ScrollReveal>

            {/* Officer 2: Compliance Officer & Principal Officer */}
            <ScrollReveal
              delayMs={120}
              className="print-avoid-break min-w-0 border-t border-slate-200 pt-8 lg:border-t-0 lg:border-l lg:border-slate-200 lg:px-8 lg:pt-0"
            >
              <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#0F2942] tabular-nums uppercase print:text-slate-900">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D] print:bg-slate-500"
                />
                <span>02</span>
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-slate-900">
                Compliance &amp; Principal Officer
              </h3>
              <dl className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
                {complianceOfficerRow ? (
                  <div>
                    <dt className="font-medium text-slate-900">
                      Compliance Officer
                    </dt>
                    <dd>{complianceOfficerRow.contactPerson}</dd>
                  </div>
                ) : null}
                {principalOfficerRow ? (
                  <div>
                    <dt className="font-medium text-slate-900">
                      Principal Officer
                    </dt>
                    <dd>{principalOfficerRow.contactPerson}</dd>
                  </div>
                ) : null}

                {sharedComplianceContact && complianceOfficerRow ? (
                  <>
                    <div>
                      <dt className="font-medium text-slate-900">Telephone</dt>
                      <dd>
                        {isLinkableValue(complianceOfficerRow.contactNo) ? (
                          <a
                            href={toTelHref(complianceOfficerRow.contactNo)}
                            className={`font-mono tabular-nums ${INLINE_LINK_CLASS}`}
                          >
                            {complianceOfficerRow.contactNo}
                          </a>
                        ) : (
                          complianceOfficerRow.contactNo
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-slate-900">Email</dt>
                      <dd>
                        {isLinkableValue(complianceOfficerRow.email) ? (
                          <a
                            href={`mailto:${complianceOfficerRow.email}`}
                            className={`break-all ${INLINE_LINK_CLASS}`}
                          >
                            {complianceOfficerRow.email}
                          </a>
                        ) : (
                          complianceOfficerRow.email
                        )}
                      </dd>
                    </div>
                  </>
                ) : (
                  <>
                    {complianceOfficerRow ? (
                      <div>
                        <dt className="font-medium text-slate-900">
                          Compliance Desk
                        </dt>
                        <dd className="space-y-0.5">
                          <span className="block">
                            {isLinkableValue(complianceOfficerRow.contactNo) ? (
                              <a
                                href={toTelHref(complianceOfficerRow.contactNo)}
                                className={`font-mono tabular-nums ${INLINE_LINK_CLASS}`}
                              >
                                {complianceOfficerRow.contactNo}
                              </a>
                            ) : (
                              complianceOfficerRow.contactNo
                            )}
                          </span>
                          <span className="block">
                            {isLinkableValue(complianceOfficerRow.email) ? (
                              <a
                                href={`mailto:${complianceOfficerRow.email}`}
                                className={`break-all ${INLINE_LINK_CLASS}`}
                              >
                                {complianceOfficerRow.email}
                              </a>
                            ) : (
                              complianceOfficerRow.email
                            )}
                          </span>
                        </dd>
                      </div>
                    ) : null}
                    {principalOfficerRow ? (
                      <div>
                        <dt className="font-medium text-slate-900">
                          Principal Officer Desk
                        </dt>
                        <dd className="space-y-0.5">
                          <span className="block">
                            {isLinkableValue(principalOfficerRow.contactNo) ? (
                              <a
                                href={toTelHref(principalOfficerRow.contactNo)}
                                className={`font-mono tabular-nums ${INLINE_LINK_CLASS}`}
                              >
                                {principalOfficerRow.contactNo}
                              </a>
                            ) : (
                              principalOfficerRow.contactNo
                            )}
                          </span>
                          <span className="block">
                            {isLinkableValue(principalOfficerRow.email) ? (
                              <a
                                href={`mailto:${principalOfficerRow.email}`}
                                className={`break-all ${INLINE_LINK_CLASS}`}
                              >
                                {principalOfficerRow.email}
                              </a>
                            ) : (
                              principalOfficerRow.email
                            )}
                          </span>
                        </dd>
                      </div>
                    ) : null}
                  </>
                )}
              </dl>
              <p className="no-print mt-4 text-sm">
                <Link
                  href="/grievance-redressal"
                  className={INLINE_LINK_CLASS}
                >
                  View full 5-row Escalation Matrix
                </Link>
              </p>
            </ScrollReveal>

            {/* Officer 3: Accessibility Nodal Officer (PwD Support) */}
            <ScrollReveal
              delayMs={240}
              className="print-avoid-break min-w-0 border-t border-slate-200 pt-8 lg:border-t-0 lg:border-l lg:border-slate-200 lg:pt-0 lg:pl-8"
            >
              <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#0F2942] tabular-nums uppercase print:text-slate-900">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D] print:bg-slate-500"
                />
                <span>03</span>
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-slate-900">
                Accessibility Nodal Officer
              </h3>
              <dl className="mt-4 space-y-2.5 text-sm leading-6 text-slate-700">
                <div>
                  <dt className="font-medium text-slate-900">
                    Nodal Officer (PwD Support)
                  </dt>
                  <dd>
                    {accessibility.nodalOfficerName}
                    <span className="block text-slate-600">
                      {accessibility.nodalOfficerDesignation}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-900">Telephone</dt>
                  <dd>
                    <a
                      href={toTelHref(accessibility.phone)}
                      className={`font-mono tabular-nums ${INLINE_LINK_CLASS}`}
                    >
                      {accessibility.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-900">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${accessibility.email}`}
                      className={`break-all ${INLINE_LINK_CLASS}`}
                    >
                      {accessibility.email}
                    </a>
                  </dd>
                </div>
              </dl>
              <p className="no-print mt-4 text-sm">
                <Link href="/accessibility" className={INLINE_LINK_CLASS}>
                  Accessibility Statement &amp; Support
                </Link>
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 4: General Inquiry Desk (#FAF9F6 Band) */}
      <section
        aria-labelledby="general-inquiry-heading"
        className="bg-[#FAF9F6] print:bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Rail: Scope & Grievance Routing Notice */}
            <ScrollReveal delayMs={0} className="min-w-0 lg:col-span-4">
              <p className="flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] text-slate-600 uppercase">
                <span
                  aria-hidden="true"
                  className="h-0.5 w-8 shrink-0 bg-[#B58D3D] print:bg-slate-400"
                />
                <span>
                  <T en="Inquiry Desk" hi="पूछताछ डेस्क" />
                </span>
              </p>
              <h2
                id="general-inquiry-heading"
                className="mt-3 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
              >
                <T en="General Inquiry Desk" hi="सामान्य पूछताछ डेस्क" />
              </h2>

              <StatutoryCallout
                variant="default"
                title="Scope & Grievance Routing Notice"
                className="mt-6"
              >
                <p>
                  General and onboarding inquiries only — no stock tips, INA
                  advice, or formal complaints.
                </p>
                <ul className="space-y-1.5 pt-1">
                  <li>
                    <Link
                      href="/grievance-redressal"
                      className={INLINE_LINK_CLASS}
                    >
                      Formal Grievance Redressal &amp; Matrix
                    </Link>
                  </li>
                  <li>
                    <a
                      href={regulatoryLinks.scores}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={INLINE_LINK_CLASS}
                    >
                      <span>SEBI SCORES 2.0 Portal</span>
                      <ExternalLinkIcon />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={regulatoryLinks.smartOdr}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={INLINE_LINK_CLASS}
                    >
                      <span>SMART ODR Portal</span>
                      <ExternalLinkIcon />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                  <li>
                    <Link href="/pricing" className={INLINE_LINK_CLASS}>
                      Plans &amp; @valid UPI Verification
                    </Link>
                  </li>
                </ul>
                <p className="pt-1 text-slate-700">
                  No cash or personal UPI accepted; verify via SEBI Check.
                </p>
              </StatutoryCallout>
            </ScrollReveal>

            {/* Right Column: Accessible Inquiry Form */}
            <ScrollReveal delayMs={120} className="min-w-0 lg:col-span-8">
              <div id="inquiry-form" className="scroll-mt-24">
                <ContactForm
                  isDemoMode={isDemoMode}
                  officialEmail={contact.email}
                  officialPhone={contact.phone}
                />
              </div>
              <div className="hidden rounded-lg border border-slate-300 bg-white p-5 text-sm leading-6 text-slate-900 print:block">
                <p className="font-semibold">
                  Offline / Print Inquiry Instructions
                </p>
                <p className="mt-1">
                  For general or administrative inquiries, please write to{" "}
                  <span className="break-all font-medium">{contact.email}</span>{" "}
                  or call{" "}
                  <span className="font-mono tabular-nums">
                    {contact.phone}
                  </span>{" "}
                  during working hours ({contact.workingHours}).
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

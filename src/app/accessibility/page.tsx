import type { Metadata } from "next";
import { AccessibilityControlsCard } from "@/components/accessibility/AccessibilityControlsCard";
import { AccessibilityFeedbackForm } from "@/components/accessibility/AccessibilityFeedbackForm";
import { PrintButton } from "@/components/compliance/PrintButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { clientConfig } from "@/config/clientConfig";

export const metadata: Metadata = {
  title: "Digital Accessibility Statement",
  description: `Digital accessibility commitment (WCAG 2.1 Level AA, GIGW, IS 17802), Nodal Officer details, and barrier-reporting form for ${clientConfig.brand.tradeName}.`,
};

const ACCESSIBILITY_MEASURES: readonly string[] = [
  "Native semantic HTML landmarks (header, nav, main, footer) paired with a visible-on-focus Skip to main content link as the first focusable control.",
  "Strict heading order (one h1 per page, sequential h2 and h3 hierarchy) across all statutory and informational routes.",
  "Minimum 4.5:1 text contrast and 4.76:1 form input border contrast (#64748B on white), exceeding WCAG 1.4.11 non-text UI thresholds.",
  "Full keyboard operability (Tab, Shift+Tab, Enter, Space, Escape) with visible focus-visible rings and focus trapping plus return inside modal dialogs.",
  "Programmatic labels on every form input, aria-live error and confirmation announcements, and zero visual-only CAPTCHAs.",
  "Accessible regulatory tables with captions, explicit column and row header scopes, and horizontal scroll wrappers on narrow screens.",
  "Clean semantic HTML presentation of the Investor Charter, Disclosures, Accessibility Statement, and Annexure E complaints data instead of scanned PDFs.",
  "Zero third-party floating accessibility overlay widgets, plus mandatory disability-status preference and assisted-callback options in onboarding requests.",
];

function toTelHref(value: string): string {
  return `tel:${value.replace(/[^+\d]/g, "")}`;
}

const INLINE_LINK_CLASS =
  "rounded-sm text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2";

/** Digital Accessibility Statement aligned with WCAG 2.1 AA, GIGW, and IS 17802. */
export default function AccessibilityPage() {
  const { accessibility, isDemoMode } = clientConfig;

  return (
    <>
      <PageHeader
        i18nKey="accessibility"
        narrow={true}
        eyebrow="WCAG 2.1 AA · GIGW · IS 17802"
        title="Digital Accessibility Statement"
        description="WCAG 2.1 AA, GIGW, and IS 17802 commitment and Nodal Officer support."
        metaSlot={<PrintButton i18nKey="default" label="Print / Save Clean Copy" />}
      />

      <div className="mx-auto max-w-4xl space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <ScrollReveal>
          <AccessibilityControlsCard />
        </ScrollReveal>

        {/* Section 1: Standards Alignment & Review Status */}
        <section aria-labelledby="standards-alignment-heading">
          <ScrollReveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2
                id="standards-alignment-heading"
                className="font-serif text-2xl font-semibold tracking-tight text-slate-900"
              >
                Standards Alignment &amp; Review Status
              </h2>
              <StatusBadge variant="neutral">
                Last Reviewed: {accessibility.lastReviewedDate}
              </StatusBadge>
            </div>
            <p className="mt-4 max-w-prose text-base leading-7 text-slate-700">
              This website is designed and maintained to align with the Web
              Content Accessibility Guidelines (WCAG) 2.1 Level AA, Guidelines for
              Indian Government Websites (GIGW), and Indian Standard IS 17802.
            </p>
          </ScrollReveal>
        </section>

        {/* Section 2: Supported Accessibility Measures */}
        <section
          aria-labelledby="accessibility-measures-heading"
          className="border-t border-slate-200 pt-10"
        >
          <ScrollReveal>
            <h2
              id="accessibility-measures-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-slate-900"
            >
              Supported Accessibility Measures
            </h2>
            <ul className="mt-4 max-w-prose list-disc space-y-2.5 pl-6 text-base leading-7 text-slate-700 marker:text-slate-500">
              {ACCESSIBILITY_MEASURES.map((measure) => (
                <li key={measure}>{measure}</li>
              ))}
            </ul>
          </ScrollReveal>
        </section>

        {/* Section 3: Accessibility Nodal Officer */}
        <section
          aria-labelledby="nodal-officer-heading"
          className="border-t border-slate-200 pt-10"
        >
          <ScrollReveal>
            <h2
              id="nodal-officer-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-slate-900"
            >
              Accessibility Nodal Officer
            </h2>

            <dl className="print-avoid-break mt-5 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-[#FAF9F6] px-6 text-sm print:bg-white">
              <div className="py-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                <dt className="font-semibold text-slate-900">Nodal Officer</dt>
                <dd className="mt-1 text-slate-800 sm:col-span-2 sm:mt-0">
                  {accessibility.nodalOfficerName}
                </dd>
              </div>
              <div className="py-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                <dt className="font-semibold text-slate-900">Designation</dt>
                <dd className="mt-1 text-slate-800 sm:col-span-2 sm:mt-0">
                  {accessibility.nodalOfficerDesignation}
                </dd>
              </div>
              <div className="py-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                <dt className="font-semibold text-slate-900">Email</dt>
                <dd className="mt-1 sm:col-span-2 sm:mt-0">
                  <a
                    href={`mailto:${accessibility.email}`}
                    className={`break-all ${INLINE_LINK_CLASS}`}
                  >
                    {accessibility.email}
                  </a>
                </dd>
              </div>
              <div className="py-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                <dt className="font-semibold text-slate-900">Phone</dt>
                <dd className="mt-1 font-mono tabular-nums sm:col-span-2 sm:mt-0">
                  <a
                    href={toTelHref(accessibility.phone)}
                    className={INLINE_LINK_CLASS}
                  >
                    {accessibility.phone}
                  </a>
                </dd>
              </div>
              <div className="py-3.5 sm:grid sm:grid-cols-3 sm:gap-4">
                <dt className="font-semibold text-slate-900">Office Address</dt>
                <dd className="mt-1 text-slate-800 sm:col-span-2 sm:mt-0">
                  {accessibility.officeAddress}
                </dd>
              </div>
            </dl>
          </ScrollReveal>
        </section>

        {/* Section 4: Feedback & Grievance Form */}
        <section
          aria-labelledby="accessibility-feedback-heading"
          className="border-t border-slate-200 pt-10"
        >
          <ScrollReveal>
            <h2
              id="accessibility-feedback-heading"
              className="mb-6 font-serif text-2xl font-semibold tracking-tight text-slate-900"
            >
              Accessibility Feedback &amp; Grievance Form
            </h2>
            <AccessibilityFeedbackForm
              isDemoMode={isDemoMode}
              nodalOfficerEmail={accessibility.email}
              nodalOfficerPhone={accessibility.phone}
            />
          </ScrollReveal>
        </section>
      </div>
    </>
  );
}

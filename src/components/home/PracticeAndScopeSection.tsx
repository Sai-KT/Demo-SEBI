import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { clientConfig } from "@/config/clientConfig";

const METHODOLOGY_STEPS = [
  {
    index: "01",
    title: "Fundamental Analysis",
    description:
      "Bottom-up review of audited filings, annual reports, industry structure, and governance records.",
  },
  {
    index: "02",
    title: "Risk-First Rationale",
    description:
      "Every report states key assumptions, valuation framework, and material downside risks upfront.",
  },
  {
    index: "03",
    title: "Equal & Transparent Governance",
    description:
      "Published research reaches all active subscribers uniformly alongside conflict disclosures and audit trails.",
  },
] as const;

const PROVIDED_ITEMS = [
  "Written equity research from public filings.",
  "Documented rationale and material risk factors.",
  "Published fee caps, complaints, and disclosures.",
  "Equal dissemination after KYC and MITC.",
] as const;

const EXCLUDED_ITEMS = [
  "No guaranteed returns or accuracy claims.",
  "No personalized investment advice or PMS.",
  "No trade execution or broker credentials.",
  "No cash payments or personal UPI.",
] as const;

/** Refined minimalist human silhouette for the Demo Mode / unconfigured portrait frame. */
function EditorialPortraitPlaceholder() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 150"
      className="block h-full w-full"
    >
      <defs>
        <linearGradient id="analyst-frame-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAF9F6" />
          <stop offset="100%" stopColor="#EAE5DA" />
        </linearGradient>
      </defs>

      <rect width="120" height="150" fill="url(#analyst-frame-bg)" />
      <rect
        x="7"
        y="7"
        width="106"
        height="136"
        fill="none"
        stroke="#CBD5E1"
        strokeWidth="0.9"
      />
      {/* Tailored jacket shoulders */}
      <path
        d="M12 150C15 117 33 98 60 98C87 98 105 117 108 150Z"
        fill="#0F2942"
        fillOpacity="0.88"
      />
      {/* Subtle lapel contour */}
      <path
        d="M42 101L55 129L60 120L65 129L78 101"
        fill="none"
        stroke="#475569"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Crisp shirt collar & tie center */}
      <path
        d="M50 96L60 120L70 96Z"
        fill="#FAF9F6"
      />
      <path
        d="M57.5 103L60 119L62.5 103L60 99.5Z"
        fill="#475569"
        fillOpacity="0.72"
      />
      {/* Neck & refined head silhouette */}
      <rect
        x="52.5"
        y="82"
        width="15"
        height="17"
        rx="4"
        fill="#475569"
        fillOpacity="0.78"
      />
      <ellipse
        cx="60"
        cy="60"
        rx="20"
        ry="24.5"
        fill="#0F2942"
        fillOpacity="0.82"
      />
      <path
        d="M23 150C25.5 124 39.5 109 60 109C80.5 109 94.5 124 97 150"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
    </svg>
  );
}

/** Tightened asymmetric 4/8 editorial band combining Principal Analyst credentials, methodology, and scope ledger. */
export function PracticeAndScopeSection() {
  const { analystProfile, brand, isDemoMode } = clientConfig;
  const showRealPortrait = Boolean(
    !isDemoMode && analystProfile.portraitImagePath,
  );

  return (
    <section
      aria-labelledby="practice-and-scope-heading"
      className="border-b border-slate-200 bg-[#FAF9F6] print:bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Rail: 4:5 Portrait Slot + Credentials + 1-Sentence Bio */}
          <ScrollReveal className="min-w-0 lg:col-span-4">
            <p className="flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] text-slate-600 uppercase">
              <span
                aria-hidden="true"
                className="h-0.5 w-8 shrink-0 bg-[#B58D3D] print:bg-slate-400"
              />
              <span>Research Practice</span>
            </p>
            <h2
              id="practice-and-scope-heading"
              className="mt-3 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
            >
              Principal Analyst &amp; Practice
            </h2>

            <div className="print-avoid-break mt-7 border-t border-slate-300 pt-5">
              {/* Stacks cleanly at 1024px (lg:) so analyst name/role never cramp */}
              <div className="flex items-start gap-4 pb-5 lg:flex-col lg:gap-3 xl:flex-row xl:gap-4">
                <figure className="flex w-28 shrink-0 flex-col sm:w-32">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-sm border border-slate-300 border-b-2 border-b-[#B58D3D] bg-[#FAF9F6] print:border-b-slate-900 print:bg-white">
                    {showRealPortrait && analystProfile.portraitImagePath ? (
                      <Image
                        unoptimized
                        src={analystProfile.portraitImagePath}
                        alt={`Portrait of ${analystProfile.name}, ${analystProfile.role}`}
                        width={160}
                        height={200}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <EditorialPortraitPlaceholder />
                    )}
                  </div>
                  {isDemoMode && !showRealPortrait ? (
                    <figcaption className="mt-1.5 text-center font-mono text-[11px] tracking-wide text-slate-600 uppercase">
                      Portrait Slot
                    </figcaption>
                  ) : null}
                </figure>

                <div className="min-w-0 pt-0.5 lg:pt-0 xl:pt-0.5">
                  <p className="font-serif text-base font-semibold leading-snug text-slate-900">
                    {analystProfile.name}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    {analystProfile.role}
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-slate-200 border-t border-slate-200 text-sm">
                <div className="py-3">
                  <dt className="font-mono text-xs tracking-[0.12em] text-slate-600 uppercase">
                    Certification
                  </dt>
                  <dd className="mt-1 space-y-1 leading-6 text-slate-800">
                    {analystProfile.certifications.map((cert) => (
                      <p key={cert}>{cert}</p>
                    ))}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="font-mono text-xs tracking-[0.12em] text-slate-600 uppercase">
                    Registration
                  </dt>
                  <dd className="mt-1 font-mono leading-6 font-semibold text-[#0F2942] tabular-nums print:text-slate-900">
                    {brand.sebiRegNo}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="font-mono text-xs tracking-[0.12em] text-slate-600 uppercase">
                    Focus
                  </dt>
                  <dd className="mt-1 leading-6 text-slate-700">
                    {analystProfile.experienceSummary}
                  </dd>
                </div>
              </dl>
            </div>
          </ScrollReveal>

          {/* Right Column: Three Tight Hairline Methodology Rows */}
          <div className="min-w-0 lg:col-span-8 lg:pt-9">
            <ol className="divide-y divide-slate-200 border-y border-slate-200">
              {METHODOLOGY_STEPS.map((step, index) => (
                <ScrollReveal
                  as="li"
                  key={step.index}
                  delayMs={index * 140}
                  className="print-avoid-break grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#0F2942] tabular-nums sm:col-span-2 print:text-slate-900">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D] print:bg-slate-500"
                    />
                    <span>{step.index}</span>
                  </p>
                  <div className="min-w-0 sm:col-span-10">
                    <h3 className="font-serif text-xl font-semibold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-prose text-sm leading-6 text-slate-700">
                      {step.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </ol>
          </div>
        </div>

        {/* Bottom Hairline Scope Ledger (4 punchy items per side) */}
        <div className="print-avoid-break mt-10 border-t border-slate-300 pt-8 lg:mt-11">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-0">
            <ScrollReveal delayMs={0} className="lg:pr-10">
              <h3 className="font-serif text-lg font-semibold text-slate-900">
                In Scope (SEBI RA)
              </h3>
              <ul className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
                {PROVIDED_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 py-3 text-sm leading-6 text-slate-700"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.6}
                      className="mt-1 h-4 w-4 shrink-0 text-[#0F2942] print:text-slate-900"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m3.25 8.25 3 3 6.5-6.75"
                      />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal
              delayMs={160}
              className="lg:border-l lg:border-slate-200 lg:pl-10"
            >
              <h3 className="font-serif text-lg font-semibold text-slate-900">
                Outside Scope (Never Provided)
              </h3>
              <ul className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
                {EXCLUDED_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 py-3 text-sm leading-6 text-slate-700"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.6}
                      className="mt-1 h-4 w-4 shrink-0 text-slate-700 print:text-slate-900"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.5 8h9"
                      />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

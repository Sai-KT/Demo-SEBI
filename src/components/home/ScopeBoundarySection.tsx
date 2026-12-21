const PROVIDED_ITEMS: readonly string[] = [
  "Objective, written equity research reports based on publicly available data.",
  "Clear documentation of valuation rationale, thesis monitorables, and material risk factors.",
  "Transparent fees within SEBI limits, published complaints data, and upfront conflict disclosures.",
  "Equal dissemination of published research to active subscribers after KYC and MITC consent.",
];

const NEVER_ITEMS: readonly string[] = [
  "Never guarantee returns, promise fixed profits, or claim accuracy percentages.",
  "Never provide personalized, client-specific investment advice (INA) or manage client portfolios.",
  "Never execute trades on your behalf or request demat, trading, or bank login credentials.",
  "Never accept cash payments or collect fees on personal/unverified UPI handles.",
];

function CheckCircleIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className="mt-0.5 h-5 w-5 shrink-0 text-[#0F2942] print:text-slate-900"
    >
      <circle cx="10" cy="10" r="8" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m6.75 10.25 2.1 2.1 4.4-4.7"
      />
    </svg>
  );
}

function MinusCircleIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className="mt-0.5 h-5 w-5 shrink-0 text-slate-700 print:text-slate-900"
    >
      <circle cx="10" cy="10" r="8" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 10h6.5" />
    </svg>
  );
}

/** Side-by-side boundary statement clarifying Research Analyst (INH) vs. Investment Adviser (INA) scope. */
export function ScopeBoundarySection() {
  return (
    <section
      aria-labelledby="scope-boundary-heading"
      className="border-b border-slate-200 bg-[#FAF9F6] print:bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase print:text-slate-700">
            Regulatory Clarity
          </p>
          <h2
            id="scope-boundary-heading"
            className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          >
            What We Provide vs. What We Never Do
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-700">
            Clear operating boundaries distinguish a SEBI-registered Research
            Analyst (<span className="font-mono text-sm">INH</span>) from an
            Investment Adviser (<span className="font-mono text-sm">INA</span>)
            or stockbroker.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Panel: General Research Scope */}
          <div className="print-avoid-break rounded-lg border border-slate-200 border-t-4 border-t-[#0F2942] bg-white p-6 sm:p-8 print:border-t-slate-900">
            <h3 className="font-sans text-lg font-semibold text-slate-900">
              What We Provide (General Securities Research)
            </h3>
            <ul className="mt-5 space-y-4">
              {PROVIDED_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                >
                  <CheckCircleIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Panel: Strict Exclusions */}
          <div className="print-avoid-break rounded-lg border border-slate-200 border-t-4 border-t-slate-600 bg-white p-6 sm:p-8 print:border-t-slate-900">
            <h3 className="font-sans text-lg font-semibold text-slate-900">
              What We Never Do (Strict Boundaries)
            </h3>
            <ul className="mt-5 space-y-4">
              {NEVER_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                >
                  <MinusCircleIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

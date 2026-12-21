interface MethodologyStep {
  index: string;
  title: string;
  description: string;
}

const METHODOLOGY_STEPS: readonly MethodologyStep[] = [
  {
    index: "01",
    title: "Fundamental Analysis",
    description:
      "Bottom-up review of publicly filed financial statements, annual reports, industry structure, and corporate governance disclosures.",
  },
  {
    index: "02",
    title: "Risk-First Rationale",
    description:
      "Every published report documents key assumptions, valuation framework, downside scenarios, and material risk factors upfront.",
  },
  {
    index: "03",
    title: "Equal & Transparent Governance",
    description:
      "Research is disseminated uniformly to eligible subscribers alongside mandatory disclosures, conflict statements, and audit trails.",
  },
];

/** Three-pillar factual overview of the research process and governance standard. */
export function ProcessSection() {
  return (
    <section
      aria-labelledby="research-process-heading"
      className="border-b border-slate-200 bg-[#FAF9F6] print:bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase print:text-slate-700">
            Research Methodology
          </p>
          <h2
            id="research-process-heading"
            className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          >
            How Our Research Works
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-700">
            A disciplined, documentation-led workflow focused on public data,
            analytical clarity, and statutory compliance.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {METHODOLOGY_STEPS.map((step) => (
            <article
              key={step.index}
              className="print-avoid-break rounded-lg border border-slate-200 bg-white p-6"
            >
              <p className="font-mono text-sm font-semibold tracking-wider text-blue-700 tabular-nums print:text-slate-700">
                {step.index}
              </p>
              <h3 className="mt-3 font-sans text-lg font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

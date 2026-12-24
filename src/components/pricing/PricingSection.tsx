"use client";

import { useCallback, useRef, useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { OnboardingModal } from "@/components/pricing/OnboardingModal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { translations } from "@/data/translations";
import type { ServicePlan } from "@/types/config";

export interface PricingSectionProps {
  plans: readonly ServicePlan[];
  isDemoMode: boolean;
}

const INR_FORMATTER = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

function formatInr(amount: number): string {
  return `₹${INR_FORMATTER.format(amount)}`;
}

/** Factual research plan cards paired with an anchored `#onboarding` trigger section. */
export function PricingSection({ plans, isDemoMode }: PricingSectionProps) {
  const { lang } = useLanguage();
  const p = translations[lang].pricing;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    plans[0]?.id ?? "",
  );
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  function openOnboarding(
    planId: string,
    buttonEl: HTMLButtonElement | null,
  ) {
    triggerRef.current = buttonEl;
    setSelectedPlanId(planId);
    setIsModalOpen(true);
  }

  const closeOnboarding = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {plans.map((plan, index) => (
          <ScrollReveal key={plan.id} delayMs={index * 90} className="flex">
            <article
              className={`print-avoid-break flex w-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md sm:p-8 print:hover:translate-y-0 print:hover:shadow-none ${
                plan.billingCycle === "Annual"
                  ? "border-t-2 border-t-[#B58D3D] print:border-t-slate-900"
                  : ""
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    lang="en"
                    className="font-serif text-2xl font-semibold tracking-tight text-slate-900"
                  >
                    {plan.name}
                  </h3>
                  <StatusBadge variant="neutral">
                    {p.cadenceLabel[plan.billingCycle]}
                  </StatusBadge>
                </div>

                <div className="mt-5 border-b border-slate-200 pb-5">
                  <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-mono text-3xl font-semibold text-[#0F2942] tabular-nums print:text-slate-900">
                      {formatInr(plan.priceInr)}
                    </span>
                    <span className="text-sm font-medium text-slate-600">
                      {p.cadenceSuffix[plan.billingCycle]}
                    </span>
                  </p>
                  <p lang="en" className="mt-1.5 text-sm leading-6 text-slate-600">
                    {plan.gstNote}
                  </p>
                </div>

                <p className="mt-5 text-sm leading-6 text-slate-700">
                  <strong className="font-semibold text-slate-900">
                    {p.suitableFor}
                  </strong>
                  <span lang="en">{plan.suitableFor}</span>
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  <strong className="font-semibold text-slate-900">
                    {p.deliveryMode}
                  </strong>
                  <span lang="en">{plan.deliveryMode}</span>
                </p>

                <div className="mt-5">
                  <p className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                    {p.deliverablesHeading}
                  </p>
                  <ul
                    lang="en"
                    className="mt-2.5 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700 marker:text-slate-500"
                  >
                    {plan.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="no-print mt-8">
                <button
                  type="button"
                  aria-label={`${p.requestOnboarding} — ${plan.name}`}
                  onClick={(event) =>
                    openOnboarding(plan.id, event.currentTarget)
                  }
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 ease-out hover:bg-[#163A5C] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  {p.requestOnboarding}
                </button>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>

      {/* Anchored Onboarding Entry Point (target for Footer /pricing#onboarding) */}
      <div
        id="onboarding"
        className="print-avoid-break mt-8 scroll-mt-24 rounded-lg border border-slate-200 bg-[#FAF9F6] p-6 print:bg-white"
      >
        <ScrollReveal
          delayMs={60}
          className="sm:flex sm:items-center sm:justify-between sm:gap-6"
        >
          <div className="min-w-0">
            <h3 className="font-serif text-xl font-semibold text-slate-900">
              {p.beginOnboardingTitle}
            </h3>
            <p className="mt-1.5 max-w-prose text-sm leading-6 text-slate-700">
              {p.beginOnboardingBody}
            </p>
          </div>
          <button
            type="button"
            onClick={(event) =>
              openOnboarding(plans[0]?.id ?? "", event.currentTarget)
            }
            className="no-print mt-4 inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none sm:mt-0"
          >
            {p.openOnboardingForm}
          </button>
        </ScrollReveal>
      </div>

      <OnboardingModal
        isOpen={isModalOpen}
        onClose={closeOnboarding}
        initialPlanId={selectedPlanId}
        plans={plans}
        isDemoMode={isDemoMode}
        triggerRef={triggerRef}
      />
    </>
  );
}

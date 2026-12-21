"use client";

import { useRef, useState } from "react";
import { OnboardingModal } from "@/components/pricing/OnboardingModal";
import { StatusBadge } from "@/components/ui/StatusBadge";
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

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className="print-avoid-break flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
                  {plan.name}
                </h3>
                <StatusBadge variant="neutral">{plan.billingCycle}</StatusBadge>
              </div>

              <div className="mt-5 border-b border-slate-200 pb-5">
                <p className="font-mono text-3xl font-semibold text-[#0F2942] tabular-nums print:text-slate-900">
                  {formatInr(plan.priceInr)}
                </p>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">
                  {plan.gstNote}
                </p>
              </div>

              <p className="mt-5 text-sm leading-6 text-slate-700">
                <strong className="font-semibold text-slate-900">
                  Suitable for:{" "}
                </strong>
                {plan.suitableFor}
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-700">
                <strong className="font-semibold text-slate-900">
                  Delivery mode:{" "}
                </strong>
                {plan.deliveryMode}
              </p>

              <div className="mt-5">
                <p className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                  Research Deliverables
                </p>
                <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700 marker:text-slate-500">
                  {plan.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="no-print mt-8">
              <button
                type="button"
                onClick={(event) => openOnboarding(plan.id, event.currentTarget)}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0F2942] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 ease-out hover:bg-[#163A5C] focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Request Onboarding
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Anchored Onboarding Entry Point (target for Footer /pricing#onboarding) */}
      <div
        id="onboarding"
        className="print-avoid-break mt-8 scroll-mt-24 rounded-lg border border-slate-200 bg-[#FAF9F6] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 print:bg-white"
      >
        <div className="min-w-0">
          <h3 className="font-serif text-xl font-semibold text-slate-900">
            Begin Onboarding Request
          </h3>
          <p className="mt-1.5 max-w-prose text-sm leading-6 text-slate-700">
            Submit your contact preferences, disability-status accessibility
            requirement, and MITC acknowledgment. KYC verification and
            verifiable consent are completed prior to any fee payment.
          </p>
        </div>
        <button
          type="button"
          onClick={(event) =>
            openOnboarding(plans[0]?.id ?? "", event.currentTarget)
          }
          className="no-print mt-4 inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none sm:mt-0"
        >
          Open Onboarding Form
        </button>
      </div>

      <OnboardingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialPlanId={selectedPlanId}
        plans={plans}
        isDemoMode={isDemoMode}
        triggerRef={triggerRef}
      />
    </>
  );
}

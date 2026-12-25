"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { annualizePlanFeeInr } from "@/config/clientConfig";
import { translations } from "@/data/translations";
import type { BillingCycle, ServicePlan } from "@/types/config";

export interface FeeAndRefundCalculatorProps {
  plans: readonly ServicePlan[];
  feeCapInrPerYear: number;
}

const INR_FORMATTER = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

function formatInr(amount: number): string {
  return `₹${INR_FORMATTER.format(amount)}`;
}

const BILLING_CYCLE_DAYS: Record<BillingCycle, number> = {
  Quarterly: 90,
  "Half-Yearly": 180,
  Annual: 365,
};

function computeDefaultDaysUsed(totalDays: number): number {
  return Math.round(totalDays / 3);
}

/**
 * Interactive illustrative calculator for upfront fee + 18% GST,
 * annualized statutory SEBI fee-cap utilization, and zero-breakage pro-rata refunds.
 */
export function FeeAndRefundCalculator({
  plans,
  feeCapInrPerYear,
}: FeeAndRefundCalculatorProps) {
  const { lang } = useLanguage();
  const p = translations[lang].pricing;
  const c = p.calc;

  const initialPlan = plans[0];
  const initialTotalDays = initialPlan
    ? BILLING_CYCLE_DAYS[initialPlan.billingCycle]
    : 90;

  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    initialPlan?.id ?? "",
  );
  const [daysUsed, setDaysUsed] = useState<number>(() =>
    computeDefaultDaysUsed(initialTotalDays),
  );

  if (plans.length === 0) {
    return null;
  }

  const activePlan =
    plans.find((plan) => plan.id === selectedPlanId) ?? plans[0];
  if (!activePlan) {
    return null;
  }

  const totalDays = BILLING_CYCLE_DAYS[activePlan.billingCycle];
  const clampedDaysUsed = Math.min(totalDays, Math.max(0, daysUsed));
  const unexpiredDays = totalDays - clampedDaysUsed;

  const baseFee = activePlan.priceInr;
  const gstAmount = Math.round(baseFee * 0.18);
  const totalPayable = baseFee + gstAmount;
  const annualizedBaseFee = annualizePlanFeeInr(activePlan);
  const capPercent =
    feeCapInrPerYear > 0 ? (annualizedBaseFee / feeCapInrPerYear) * 100 : 0;
  const capPercentLabel = capPercent.toFixed(1);
  const clampedBarWidth = Math.min(100, Math.max(0, capPercent));
  const sliderProgressPercent = (
    totalDays > 0
      ? Math.min(100, Math.max(0, (clampedDaysUsed / totalDays) * 100))
      : 0
  ).toFixed(1);
  const isWithinCap = annualizedBaseFee <= feeCapInrPerYear;

  const refundAmount = Math.round(baseFee * (unexpiredDays / totalDays));

  const presets = [
    { label: c.presetDay0, days: 0 },
    { label: c.preset30Days, days: Math.min(30, totalDays) },
    { label: c.presetMidTerm, days: Math.round(totalDays / 2) },
  ] as const;

  function handleSelectPlan(plan: ServicePlan) {
    const nextTotalDays = BILLING_CYCLE_DAYS[plan.billingCycle];
    setSelectedPlanId(plan.id);
    setDaysUsed(computeDefaultDaysUsed(nextTotalDays));
  }

  return (
    <div className="paper-elevation print-avoid-break overflow-hidden rounded-lg border border-slate-300 border-t-2 border-t-[#0F2942] bg-white print:border-t-slate-900">
      {/* Interactive Top Control Strip (screen-only) */}
      <div className="no-print space-y-6 border-b border-slate-200 bg-[#FAF9F6] px-5 py-6 sm:px-8">
        <fieldset>
          <legend className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-slate-700 uppercase">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D]"
            />
            <span>{c.selectPlan}</span>
          </legend>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {plans.map((plan) => {
              const isSelected = plan.id === activePlan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectPlan(plan)}
                  className={`flex min-h-[44px] cursor-pointer flex-wrap items-center justify-between gap-2 rounded-md border px-4 py-3 text-left text-sm transition-[color,background-color,border-color,box-shadow] duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none ${
                    isSelected
                      ? "border-[#0F2942] bg-[#0F2942] text-white shadow-xs hover:bg-[#163A5C]"
                      : "border-border-strong bg-white text-[#0F2942] hover:border-[#0F2942] hover:bg-slate-50"
                  }`}
                >
                  <span lang="en" className="font-semibold">
                    {plan.name}
                  </span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    {formatInr(plan.priceInr)} ·{" "}
                    {p.cadenceLabel[plan.billingCycle]}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="border-t border-slate-200 pt-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <label
              htmlFor="refund-days-slider"
              className="text-sm font-medium text-slate-900"
            >
              {c.terminationLabel}
            </label>
            <p className="rounded border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0F2942] tabular-nums sm:text-sm">
              {c.dayWord} {clampedDaysUsed} {c.ofWord} {totalDays}
            </p>
          </div>

          <div className="mt-2 flex items-center">
            <input
              id="refund-days-slider"
              type="range"
              min={0}
              max={totalDays}
              step={1}
              value={clampedDaysUsed}
              onChange={(event) => setDaysUsed(Number(event.target.value))}
              aria-valuetext={`${clampedDaysUsed} / ${totalDays} (${unexpiredDays})`}
              style={
                {
                  "--slider-progress": `${sliderProgressPercent}%`,
                } as CSSProperties
              }
              className="wealth-range-slider"
            />
          </div>

          <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-600 tabular-nums">
            <span>{c.presetDay0}</span>
            <span>
              {c.dayWord} {totalDays}
            </span>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[11px] tracking-[0.1em] text-slate-600 uppercase">
              {c.presetsLabel}
            </span>
            {presets.map((preset) => {
              const isActive = clampedDaysUsed === preset.days;
              return (
                <button
                  key={preset.label}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setDaysUsed(preset.days)}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-md border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none ${
                    isActive
                      ? "border-[#0F2942] bg-[#0F2942] text-white hover:bg-[#163A5C]"
                      : "border-border-strong bg-white text-[#0F2942] hover:border-[#0F2942] hover:bg-slate-50"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Two-Column Swiss Ledger Output (screen-only interactive result) */}
      <div className="no-print grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        {/* Left Column: Upfront Fee & Statutory Cap Check */}
        <div className="flex flex-col justify-between p-5 sm:p-8">
          <div>
            <h3 className="font-serif text-xl font-semibold tracking-tight text-slate-900">
              {c.leftHeading}
            </h3>

            <dl className="mt-5 divide-y divide-slate-200 border-t border-slate-200 text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-slate-700">
                  {c.baseFeeLabel} ({p.cadenceLabel[activePlan.billingCycle]})
                </dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums">
                  {formatInr(baseFee)}
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-slate-700">{c.gstLabel}</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums">
                  {formatInr(gstAmount)}
                </dd>
              </div>
            </dl>

            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3 rounded-md border border-slate-200 border-t-2 border-t-[#0F2942] bg-[#FAF9F6] px-4 py-3.5">
              <p className="text-sm font-semibold text-slate-900">
                {c.totalPayableLabel}
              </p>
              <p className="font-serif text-3xl font-semibold tracking-tight text-[#0F2942] tabular-nums sm:text-[2rem]">
                {formatInr(totalPayable)}
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-md border border-slate-200 bg-[#FAF9F6] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-slate-700 uppercase">
                {c.capVerificationTitle}
              </p>
              <StatusBadge variant={isWithinCap ? "verified" : "alert"}>
                {isWithinCap ? c.withinCap : c.exceedsCap}
              </StatusBadge>
            </div>

            <dl className="mt-3 space-y-1.5 text-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <dt className="text-slate-700">{c.annualizedBaseLabel}</dt>
                <dd className="font-mono font-semibold text-[#0F2942] tabular-nums">
                  {formatInr(annualizedBaseFee)} / yr
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <dt className="text-slate-700">{c.statutoryCapLabel}</dt>
                <dd className="font-mono text-slate-800 tabular-nums">
                  {formatInr(feeCapInrPerYear)} / yr
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <dt className="text-slate-700">{c.capUtilizedLabel}</dt>
                <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                  {capPercentLabel}%
                </dd>
              </div>
            </dl>

            <div
              aria-hidden="true"
              className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200"
            >
              <div
                className={`h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none ${
                  isWithinCap ? "bg-[#0F2942]" : "bg-red-700"
                }`}
                style={{ width: `${clampedBarWidth}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Column: Proportionate Pro-Rata Refund Illustration */}
        <div className="flex flex-col justify-between p-5 sm:p-8">
          <div>
            <h3 className="font-serif text-xl font-semibold tracking-tight text-slate-900">
              {c.rightHeading}
            </h3>

            <dl className="mt-5 divide-y divide-slate-200 border-t border-slate-200 text-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-4 py-3">
                <dt className="text-slate-700">{c.periodBreakdownLabel}</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums">
                  {clampedDaysUsed} {c.daysUsedSuffix} · {unexpiredDays}{" "}
                  {c.daysRemainingSuffix}
                </dd>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-4 py-3">
                <dt className="text-slate-700">{c.breakageLabel}</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums">
                  ₹0
                  <span className="ml-2 font-sans text-xs font-normal text-slate-600">
                    {c.zeroBreakageNote}
                  </span>
                </dd>
              </div>
            </dl>

            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3 rounded-md border border-slate-200 border-t-2 border-t-[#0F2942] bg-[#FAF9F6] px-4 py-3.5">
              <p className="text-sm font-semibold text-slate-900">
                {c.refundLabel}
              </p>
              <p className="font-serif text-3xl font-semibold tracking-tight text-[#0F2942] tabular-nums sm:text-[2rem]">
                {formatInr(refundAmount)}
              </p>
            </div>
          </div>

          <p className="mt-5 border-t border-slate-200 pt-4 text-xs leading-5 text-slate-600">
            {lang === "hi"
              ? `केवल उदाहरणार्थ गणना — कर या कानूनी सलाह नहीं। SEBI की ${formatInr(feeCapInrPerYear)}/वर्ष `
              : `Illustrative calculation only — not tax or legal advice. Under SEBI Research Analyst norms, premature termination entitles the client to a proportionate refund of the unexpired base subscription period with zero breakage penalty. SEBI's ${formatInr(feeCapInrPerYear)}/year `}
            {c.footnoteSuffix}
          </p>
        </div>
      </div>

      {/* Print-Safe Static Summary Table covering all configured plans */}
      <div className="hidden p-6 print:block">
        <p className="mb-3 font-serif text-lg font-semibold text-slate-900">
          Statutory Fee, 18% GST &amp; Annual Cap Summary (All Plans)
        </p>
        <table className="w-full border-collapse border border-slate-300 text-left text-sm">
          <caption className="sr-only">
            Configured subscription plan fees, statutory 18% GST, total payable,
            and annualized fee comparison against the SEBI annual cap.
          </caption>
          <thead>
            <tr className="border-b border-slate-300 bg-slate-50">
              <th scope="col" className="border-r border-slate-300 px-3 py-2 font-semibold">
                Plan Name
              </th>
              <th scope="col" className="border-r border-slate-300 px-3 py-2 font-semibold">
                Cadence
              </th>
              <th scope="col" className="border-r border-slate-300 px-3 py-2 text-right font-semibold">
                Base Fee
              </th>
              <th scope="col" className="border-r border-slate-300 px-3 py-2 text-right font-semibold">
                18% GST
              </th>
              <th scope="col" className="border-r border-slate-300 px-3 py-2 text-right font-semibold">
                Total Payable
              </th>
              <th scope="col" className="px-3 py-2 text-right font-semibold">
                Annualized vs. {formatInr(feeCapInrPerYear)} Cap
              </th>
            </tr>
          </thead>
          <tbody>
            {plans.map((plan) => {
              const gst = Math.round(plan.priceInr * 0.18);
              const total = plan.priceInr + gst;
              const annualized = annualizePlanFeeInr(plan);
              const pct =
                feeCapInrPerYear > 0
                  ? ((annualized / feeCapInrPerYear) * 100).toFixed(1)
                  : "0.0";
              return (
                <tr key={plan.id} className="border-b border-slate-300">
                  <td className="border-r border-slate-300 px-3 py-2">
                    {plan.name}
                  </td>
                  <td className="border-r border-slate-300 px-3 py-2">
                    {plan.billingCycle}
                  </td>
                  <td className="border-r border-slate-300 px-3 py-2 text-right font-mono tabular-nums">
                    {formatInr(plan.priceInr)}
                  </td>
                  <td className="border-r border-slate-300 px-3 py-2 text-right font-mono tabular-nums">
                    {formatInr(gst)}
                  </td>
                  <td className="border-r border-slate-300 px-3 py-2 text-right font-mono tabular-nums">
                    {formatInr(total)}
                  </td>
                  <td className="px-3 py-2 text-right font-mono tabular-nums">
                    {formatInr(annualized)} / yr ({pct}%)
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-3 text-xs leading-5 text-slate-700">
          Premature termination carries a ₹0 breakage fee and a proportionate
          base-fee refund for unexpired days. Statutory GST adjustments follow
          applicable GST credit-note regulations.
        </p>
      </div>
    </div>
  );
}

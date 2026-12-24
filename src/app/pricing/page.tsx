import type { Metadata } from "next";
import { PrintButton } from "@/components/compliance/PrintButton";
import { FeeAndRefundCalculator } from "@/components/pricing/FeeAndRefundCalculator";
import { PricingSection } from "@/components/pricing/PricingSection";
import { UpiVerificationCard } from "@/components/pricing/UpiVerificationCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { clientConfig } from "@/config/clientConfig";
import { sebiStaticTexts } from "@/data/sebiStaticTexts";

export const metadata: Metadata = {
  title: "Research Plans, Fee Rules & Payment Verification",
  description: `General equity research subscription plans, SEBI fee cap and refund rules, and @valid UPI payment verification details for ${clientConfig.brand.tradeName} (SEBI Reg. No.: ${clientConfig.brand.sebiRegNo}).`,
};

const FEE_POLICY_TILES = [
  {
    value: "₹1,51,000 / year",
    label: "Individual / HUF family fee cap (excl. GST)",
  },
  {
    value: "12 Months",
    label: "Maximum advance fee collection period",
  },
  {
    value: "0% Breakage",
    label: "Proportionate refund on premature termination",
  },
  {
    value: "No Cash",
    label: "KYC & verifiable MITC consent mandatory",
  },
] as const;

/** Subscription plans, statutory fee/refund disclosures, and verified payment channels. */
export default function PricingPage() {
  const { isDemoMode, payments, plans } = clientConfig;

  return (
    <>
      <PageHeader
        eyebrow="Research Services & Fee Transparency"
        title="Research Plans, Fee Rules & Payment Verification"
        description="Transparent fixed fees and @valid UPI verification for general equity research subscriptions."
        metaSlot={<PrintButton label="Print / Save Clean Copy" />}
      />

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Section 1: Service Tier Cards + #onboarding anchor */}
        <section aria-labelledby="research-plans-heading">
          <h2
            id="research-plans-heading"
            className="mb-6 font-serif text-2xl font-semibold tracking-tight text-slate-900"
          >
            Available Research Plans
          </h2>
          <PricingSection plans={plans} isDemoMode={isDemoMode} />
        </section>

        {/* Section 2: Fee, 18% GST & Pro-Rata Refund Calculator */}
        <section
          id="fee-calculator"
          aria-labelledby="fee-calculator-heading"
          className="scroll-mt-24 border-t border-slate-200 pt-12"
        >
          <ScrollReveal>
            <h2
              id="fee-calculator-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-slate-900"
            >
              Fee, 18% GST &amp; Pro-Rata Refund Calculator
            </h2>
            <p className="mt-2 mb-6 max-w-2xl text-sm leading-6 text-slate-700">
              Preview upfront subscription charges including statutory 18% GST,
              check annualized fee compliance against SEBI&apos;s annual cap,
              and model a zero-breakage proportionate refund on early exit.
            </p>
            <FeeAndRefundCalculator
              plans={plans}
              feeCapInrPerYear={payments.feeCapInrPerYear}
            />
          </ScrollReveal>
        </section>

        {/* Section 3: Mandatory Fee Cap & Refund Policy */}
        <section
          aria-labelledby="fee-policy-heading"
          className="border-t border-slate-200 pt-12"
        >
          <h2
            id="fee-policy-heading"
            className="font-serif text-2xl font-semibold tracking-tight text-slate-900"
          >
            Mandatory SEBI Fee Cap &amp; Refund Policy
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEE_POLICY_TILES.map((tile, index) => (
              <ScrollReveal
                key={tile.value}
                delayMs={index * 90}
                className="flex"
              >
                <div className="print-avoid-break w-full rounded-lg border border-slate-200 bg-[#FAF9F6] p-5 print:bg-white">
                  <p className="font-mono text-lg font-semibold text-[#0F2942] tabular-nums print:text-slate-900">
                    {tile.value}
                  </p>
                  <p className="mt-1.5 text-sm leading-5 text-slate-700">
                    {tile.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delayMs={60}>
            <div className="print-avoid-break mt-6 rounded-lg border border-slate-200 bg-white p-6">
              <ul className="max-w-prose list-disc space-y-2.5 pl-6 text-base leading-7 text-slate-700 marker:text-slate-500">
                {sebiStaticTexts.feeAndRefundPolicyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </section>

        {/* Section 3: Official Payment Channels & SEBI Check */}
        <section
          aria-labelledby="payment-verification-heading"
          className="border-t border-slate-200 pt-12"
        >
          <ScrollReveal>
            <h2
              id="payment-verification-heading"
              className="mb-6 font-serif text-2xl font-semibold tracking-tight text-slate-900"
            >
              Official Payment Channels &amp; SEBI Check Verification
            </h2>
            <UpiVerificationCard />
          </ScrollReveal>
        </section>
      </div>
    </>
  );
}

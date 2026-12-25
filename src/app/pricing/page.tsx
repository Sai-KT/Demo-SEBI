import type { Metadata } from "next";
import { PrintButton } from "@/components/compliance/PrintButton";
import { T } from "@/components/i18n/TranslatedText";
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
    valueHi: "₹1,51,000 / वर्ष",
    label: "Individual / HUF family fee cap (excl. GST)",
    labelHi: "व्यक्तिगत / HUF पारिवारिक शुल्क सीमा (GST अतिरिक्त)",
  },
  {
    value: "12 Months",
    valueHi: "12 माह",
    label: "Maximum advance fee collection period",
    labelHi: "अधिकतम अग्रिम शुल्क संग्रह अवधि",
  },
  {
    value: "0% Breakage",
    valueHi: "0% ब्रेकेज",
    label: "Proportionate refund on premature termination",
    labelHi: "समयपूर्व समाप्ति पर आनुपातिक रिफंड",
  },
  {
    value: "No Cash",
    valueHi: "नकद वर्जित",
    label: "KRA-verified KYC & verifiable MITC consent mandatory",
    labelHi: "KRA-सत्यापित KYC एवं सत्यापन योग्य MITC सहमति अनिवार्य",
  },
] as const;

/** Subscription plans, statutory fee/refund disclosures, and verified payment channels. */
export default function PricingPage() {
  const { isDemoMode, payments, plans } = clientConfig;

  return (
    <>
      <PageHeader
        i18nKey="pricing"
        eyebrow="Research Services & Fee Transparency"
        title="Research Plans, Fee Rules & Payment Verification"
        description="Transparent fixed fees and @valid UPI verification for general equity research subscriptions."
        metaSlot={<PrintButton i18nKey="default" label="Print / Save Clean Copy" />}
      />

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Section 1: Service Tier Cards + #onboarding anchor */}
        <section aria-labelledby="research-plans-heading">
          <h2
            id="research-plans-heading"
            className="mb-6 font-serif text-2xl font-semibold tracking-tight text-slate-900"
          >
            <T en="Available Research Plans" hi="उपलब्ध शोध प्लान" />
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
              <T
                en="Fee, 18% GST & Pro-Rata Refund Calculator"
                hi="शुल्क, 18% GST और आनुपातिक रिफंड कैलकुलेटर"
              />
            </h2>
            <p className="mt-2 mb-6 max-w-[60ch] text-sm leading-6 text-slate-700">
              <T
                en="Preview upfront subscription charges including statutory 18% GST, check annualized fee compliance against SEBI's annual cap, and model a zero-breakage proportionate refund on early exit."
                hi="वैधानिक 18% GST सहित अग्रिम सदस्यता शुल्क देखें, SEBI की वार्षिक सीमा से तुलना करें और समयपूर्व समाप्ति पर शून्य ब्रेकेज शुल्क वाले आनुपातिक रिफंड का आकलन करें।"
              />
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
            <T
              en="Mandatory SEBI Fee Cap & Refund Policy"
              hi="अनिवार्य SEBI शुल्क सीमा एवं रिफंड नीति"
            />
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
                    <T en={tile.value} hi={tile.valueHi} />
                  </p>
                  <p className="mt-1.5 text-sm leading-5 text-slate-700">
                    <T en={tile.label} hi={tile.labelHi} />
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delayMs={60}>
            <div className="print-avoid-break mt-6 rounded-lg border border-slate-200 bg-white p-6">
              <ul
                lang="en"
                className="max-w-prose list-disc space-y-2.5 pl-6 text-base leading-7 text-slate-700 marker:text-slate-500"
              >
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
              <T
                en="Official Payment Channels & SEBI Check Verification"
                hi="आधिकारिक भुगतान माध्यम एवं SEBI Check सत्यापन"
              />
            </h2>
            <UpiVerificationCard />
          </ScrollReveal>
        </section>
      </div>
    </>
  );
}

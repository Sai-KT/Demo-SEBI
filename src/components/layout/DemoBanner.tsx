import { clientConfig } from "@/config/clientConfig";

/**
 * High-contrast preview notice shown across all routes when `isDemoMode` is true.
 * Renders nothing in live client deployments (`isDemoMode: false`).
 */
export function DemoBanner() {
  if (!clientConfig.isDemoMode) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Template preview notice"
      className="no-print border-b border-amber-300 bg-[#FEF3C7] text-[#78350F]"
    >
      <div className="mx-auto max-w-6xl px-4 py-1.5 text-center text-xs leading-5 font-medium sm:px-6 lg:px-8">
        {clientConfig.demoBannerText}
      </div>
    </div>
  );
}

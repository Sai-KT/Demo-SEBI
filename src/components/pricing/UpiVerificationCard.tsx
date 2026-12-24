import Image from "next/image";
import { CopyButton } from "@/components/ui/CopyButton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { clientConfig } from "@/config/clientConfig";

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className="ml-1 inline-block h-3.5 w-3.5 shrink-0 align-[-0.125em]"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.25 3.75H3.75v8.5h8.5v-2.5M9.25 3.75h3v3M12.25 3.75 7.5 8.5"
      />
    </svg>
  );
}

/** Inline vector guide illustrating the green-triangle thumbs-up `@valid` emblem (zero SEBI logo, zero 404). */
function DemoValidQrGuideSvg() {
  return (
    <svg
      role="img"
      aria-label="Illustrative placeholder diagram showing the green triangle and white thumbs-up verification mark used on @valid UPI QR codes"
      viewBox="0 0 220 220"
      className="aspect-square h-auto w-full max-w-[220px] rounded-md border border-slate-300 bg-white"
    >
      {/* Stylized abstract finder corners — not a scannable QR code */}
      <rect x="18" y="18" width="44" height="44" rx="4" fill="none" stroke="#0F2942" strokeWidth="6" />
      <rect x="30" y="30" width="20" height="20" rx="2" fill="#0F2942" />
      <rect x="158" y="18" width="44" height="44" rx="4" fill="none" stroke="#0F2942" strokeWidth="6" />
      <rect x="170" y="30" width="20" height="20" rx="2" fill="#0F2942" />
      <rect x="18" y="158" width="44" height="44" rx="4" fill="none" stroke="#0F2942" strokeWidth="6" />
      <rect x="30" y="170" width="20" height="20" rx="2" fill="#0F2942" />

      {/* Subtle muted pattern blocks */}
      <g fill="#CBD5E1">
        <rect x="80" y="24" width="12" height="12" rx="1" />
        <rect x="104" y="24" width="12" height="12" rx="1" />
        <rect x="128" y="24" width="12" height="12" rx="1" />
        <rect x="24" y="80" width="12" height="12" rx="1" />
        <rect x="24" y="104" width="12" height="12" rx="1" />
        <rect x="24" y="128" width="12" height="12" rx="1" />
        <rect x="184" y="80" width="12" height="12" rx="1" />
        <rect x="184" y="104" width="12" height="12" rx="1" />
        <rect x="184" y="128" width="12" height="12" rx="1" />
        <rect x="80" y="184" width="12" height="12" rx="1" />
        <rect x="104" y="184" width="12" height="12" rx="1" />
        <rect x="128" y="184" width="12" height="12" rx="1" />
        <rect x="158" y="160" width="12" height="12" rx="1" />
        <rect x="182" y="160" width="12" height="12" rx="1" />
        <rect x="158" y="184" width="12" height="12" rx="1" />
        <rect x="182" y="184" width="12" height="12" rx="1" />
      </g>

      {/* Center white backing ring */}
      <circle cx="110" cy="110" r="54" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />

      {/* Illustrative green triangle verification mark with white thumbs-up */}
      <polygon points="110,64 156,144 64,144" fill="#047857" stroke="#065F46" strokeWidth="2" strokeLinejoin="round" />
      <g fill="#FFFFFF">
        {/* Cuff */}
        <rect x="93" y="114" width="9" height="20" rx="1.5" />
        {/* Hand & thumb */}
        <path d="M105 114.5h3.5l5-10.5c1-2 4-1.5 4.2.8l-.6 6.2h7.6c2.6 0 4.5 2.4 4 5l-2.1 11.4c-.4 2.1-2.2 3.6-4.4 3.6H105v-16.5Z" />
      </g>
    </svg>
  );
}

/** Payment verification panel displaying `@valid` UPI handle, bank particulars, CeFCoM note, and SEBI Check link. */
export function UpiVerificationCard() {
  const { brand, isDemoMode, payments, regulatoryLinks } = clientConfig;

  const bankRows = [
    { label: "Account Name", value: payments.bankAccountName, mono: false },
    { label: "Bank Name", value: payments.bankName, mono: false },
    { label: "Account Number", value: payments.accountNumber, mono: true },
    { label: "IFSC Code", value: payments.ifscCode, mono: true },
  ] as const;

  return (
    <div className="paper-elevation print-avoid-break rounded-lg border border-slate-200 border-t-2 border-t-[#B58D3D] bg-white p-5 sm:p-8 print:border-t-slate-900">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left Column: Handle, Bank Details & SEBI Check */}
        <div className="min-w-0 lg:col-span-7">
          <StatusBadge variant="verified">
            SEBI Validated Payment Channel
          </StatusBadge>
          <h3 className="mt-3 font-serif text-xl font-semibold text-slate-900 sm:text-2xl">
            Verify Before You Pay — @valid UPI &amp; Bank Particulars
          </h3>

          <div className="mt-5 rounded-md border border-emerald-200 bg-[#ECFDF5] p-4 print:border-slate-300 print:bg-white">
            <p className="text-xs font-semibold tracking-wide text-[#065F46] uppercase print:text-slate-700">
              Verified @valid UPI ID
              {isDemoMode ? " (Demo Placeholder)" : ""}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-base font-semibold break-all text-slate-900 sm:text-lg">
                {payments.validUpiId}
              </p>
              <CopyButton
                value={payments.validUpiId}
                label="Copy"
                copiedLabel="Copied"
                ariaLabel={`Copy @valid UPI ID ${payments.validUpiId}`}
              />
            </div>
          </div>

          <dl className="mt-5 divide-y divide-slate-200 border-y border-slate-200 text-sm">
            {bankRows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <dt className="font-medium text-slate-600">{row.label}</dt>
                <dd
                  className={`break-words text-slate-900 sm:text-right ${
                    row.mono ? "font-mono font-semibold tabular-nums" : ""
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 max-w-prose text-sm leading-6 text-slate-700">
            {payments.cefcomNote} Personal or unverified UPI handles and cash
            payments are strictly prohibited.
          </p>

          <div className="mt-5">
            <a
              href={regulatoryLinks.sebiCheck}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-sm text-sm font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <span>Verify via SEBI Check</span>
              <ExternalLinkIcon />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        {/* Right Column: Zero-404 QR Presentation */}
        <div className="flex flex-col items-center rounded-lg border border-slate-200 bg-[#FAF9F6] p-4 text-center sm:p-6 lg:col-span-5 print:bg-white">
          <p className="mb-4 text-xs font-semibold tracking-widest text-slate-700 uppercase">
            {isDemoMode
              ? "Illustrative @valid UPI QR Guide"
              : "Official @valid UPI QR Code"}
          </p>

          {isDemoMode ? (
            <DemoValidQrGuideSvg />
          ) : (
            <Image
              src={payments.upiQrImagePath}
              alt={`Verified @valid UPI QR code for ${brand.tradeName}`}
              width={220}
              height={220}
              unoptimized
              className="aspect-square h-auto w-full max-w-[220px] rounded-md border border-slate-300 bg-white object-contain"
            />
          )}

          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-700">
            {isDemoMode
              ? "Illustrative Demo QR Guide — Production client websites display the RA's bank-issued @valid UPI QR code here."
              : "Look for the green triangle with white thumbs-up symbol and confirm details on SEBI Check before approving any transfer."}
          </p>
        </div>
      </div>
    </div>
  );
}

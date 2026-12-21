import type { ReactNode } from "react";

export type StatutoryCalloutVariant = "default" | "warning" | "verified";

export interface StatutoryCalloutProps {
  title?: string;
  variant?: StatutoryCalloutVariant;
  children: ReactNode;
  className?: string;
}

const CONTAINER_CLASSES: Record<StatutoryCalloutVariant, string> = {
  default:
    "bg-slate-50 border border-slate-200 border-l-4 border-l-[#0F2942] text-slate-700",
  warning:
    "bg-[#FFFBEB] border border-amber-200 border-l-4 border-l-amber-700 text-slate-800",
  verified:
    "bg-[#ECFDF5] border border-emerald-200 border-l-4 border-l-emerald-700 text-[#065F46]",
};

const TITLE_CLASSES: Record<StatutoryCalloutVariant, string> = {
  default: "text-slate-900",
  warning: "text-[#78350F]",
  verified: "text-[#065F46]",
};

/** Left-accented statutory disclosure callout with print-safe break handling. */
export function StatutoryCallout({
  title,
  variant = "default",
  children,
  className = "",
}: StatutoryCalloutProps) {
  return (
    <div
      className={`print-avoid-break rounded-r-lg p-5 text-sm leading-6 print:border-slate-300 print:border-l-slate-900 print:bg-white print:text-slate-900 ${CONTAINER_CLASSES[variant]} ${className}`.trim()}
    >
      {title ? (
        <p
          className={`mb-2 text-sm font-semibold print:text-slate-900 ${TITLE_CLASSES[variant]}`}
        >
          {title}
        </p>
      ) : null}
      <div className="space-y-2">{children}</div>
    </div>
  );
}

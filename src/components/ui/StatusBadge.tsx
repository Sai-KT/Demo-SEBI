import type { ReactNode } from "react";

export type StatusBadgeVariant = "neutral" | "verified" | "demo" | "alert";

export interface StatusBadgeProps {
  variant?: StatusBadgeVariant;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<StatusBadgeVariant, string> = {
  neutral: "bg-slate-100 text-slate-800 border-slate-300",
  verified: "bg-[#ECFDF5] text-[#065F46] border-emerald-200",
  demo: "bg-[#FEF3C7] text-[#78350F] border-amber-300",
  alert: "bg-red-50 text-red-800 border-red-200",
};

/** Compact institutional status pill meeting WCAG 2.1 AA contrast across variants. */
export function StatusBadge({
  variant = "neutral",
  children,
  className = "",
}: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex max-w-full items-center rounded-full border px-2.5 py-0.5 text-center text-xs leading-snug font-medium tracking-wide whitespace-normal sm:whitespace-nowrap print:border-slate-400 print:bg-white print:text-slate-900 ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}

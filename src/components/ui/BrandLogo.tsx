import Image from "next/image";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { clientConfig } from "@/config/clientConfig";

export interface MeridianCrestProps {
  sizePx?: number;
  tone?: "light" | "dark";
  className?: string;
}

/** Minimalist geometric meridian emblem with fine navy/white hairlines and decorative brass axis. */
export function MeridianCrest({
  sizePx = 24,
  tone = "light",
  className = "",
}: MeridianCrestProps) {
  const strokeClass =
    tone === "dark"
      ? "stroke-white/90 print:stroke-slate-900"
      : "stroke-[#0F2942] print:stroke-slate-900";

  return (
    <svg
      aria-hidden="true"
      width={sizePx}
      height={sizePx}
      viewBox="0 0 32 32"
      fill="none"
      className={`shrink-0 ${className}`.trim()}
    >
      <rect
        x="2.5"
        y="2.5"
        width="27"
        height="27"
        rx="2.5"
        strokeWidth={1}
        strokeOpacity={0.28}
        className={strokeClass}
      />
      <circle cx="16" cy="16" r="10.25" strokeWidth={1.75} className={strokeClass} />
      <ellipse
        cx="16"
        cy="16"
        rx="4.9"
        ry="10.25"
        strokeWidth={1.35}
        className={strokeClass}
      />
      <line
        x1="5.75"
        y1="16"
        x2="26.25"
        y2="16"
        strokeWidth={1.35}
        className={strokeClass}
      />
      <line
        x1="16"
        y1="2.75"
        x2="16"
        y2="29.25"
        stroke="#B58D3D"
        strokeWidth={1.5}
        strokeLinecap="round"
        className="print:stroke-slate-700"
      />
      <circle
        cx="16"
        cy="16"
        r="2"
        className={
          tone === "dark"
            ? "fill-white print:fill-slate-900"
            : "fill-[#0F2942] print:fill-slate-900"
        }
      />
    </svg>
  );
}

export interface BrandLogoProps {
  surface?: "light" | "dark";
  showRegNo?: boolean;
  size?: "header" | "footer";
}

/**
 * Config-driven institutional brand lockup supporting:
 * - Bespoke architectural crest + serif wordmark when `brand.logoPath` is unset (Demo Mode).
 * - Client square `"mark"` (`alt=""`) or horizontal `"wordmark"` (`alt={brand.tradeName}`).
 */
export function BrandLogo({
  surface = "light",
  showRegNo = true,
  size = "header",
}: BrandLogoProps) {
  const { brand } = clientConfig;
  const isDark = surface === "dark";
  const isHeader = size === "header";
  const variant = brand.logoVariant ?? "mark";

  const hasCustomLogo = Boolean(brand.logoPath);
  const resolvedSrc =
    isDark && brand.logoDarkPath ? brand.logoDarkPath : brand.logoPath;
  const needsDarkPlate = Boolean(isDark && hasCustomLogo && !brand.logoDarkPath);

  const nameClass = isDark
    ? "font-serif font-semibold tracking-[-0.015em] leading-tight text-white print:text-slate-900"
    : "font-serif font-semibold tracking-[-0.015em] leading-tight text-slate-900";
  const nameSizeClass = isHeader
    ? "text-[17px] sm:text-[18px]"
    : "text-[17px]";
  const regClass = isDark
    ? "block font-mono text-[11px] tracking-[0.04em] text-slate-300 tabular-nums print:text-slate-700"
    : "block font-mono text-[11px] tracking-[0.04em] text-slate-600 tabular-nums";

  // Horizontal full-wordmark client logo mode
  if (hasCustomLogo && resolvedSrc && variant === "wordmark") {
    const imgElement = (
      <Image
        unoptimized
        src={resolvedSrc}
        alt={brand.tradeName}
        width={190}
        height={40}
        className="h-8 w-auto max-w-[190px] object-contain sm:h-9"
      />
    );

    return (
      <span className="inline-flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
        {needsDarkPlate ? (
          <span className="inline-flex items-center rounded-sm bg-white/95 px-2.5 py-1.5 print:bg-white print:p-0">
            {imgElement}
          </span>
        ) : (
          imgElement
        )}
        {showRegNo ? (
          <>
            <span
              aria-hidden="true"
              className={`hidden h-6 w-px shrink-0 sm:block ${
                isDark ? "bg-white/25 print:bg-slate-300" : "bg-slate-200"
              }`}
            />
            <span translate="no" className={regClass}>SEBI Reg: {brand.sebiRegNo}</span>
          </>
        ) : null}
        {brand.isPartTimeRA && isHeader ? (
          <StatusBadge variant="neutral">Part-Time RA</StatusBadge>
        ) : null}
      </span>
    );
  }

  // Square emblem / crest + upright serif trade name ("mark" mode or default crest)
  const frameSizeClass = isHeader ? "h-[38px] w-[38px]" : "h-9 w-9";
  const crestPx = isHeader ? 26 : 24;

  return (
    <span className="flex min-w-0 items-center gap-3">
      {hasCustomLogo && resolvedSrc ? (
        <span
          className={`flex shrink-0 items-center justify-center overflow-hidden rounded-sm ${frameSizeClass} ${
            needsDarkPlate
              ? "bg-white/95 p-1 print:bg-white"
              : isDark
                ? "bg-transparent"
                : "bg-white"
          }`}
        >
          <Image
            unoptimized
            src={resolvedSrc}
            alt=""
            width={40}
            height={40}
            className="h-full w-full object-contain"
          />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={`flex shrink-0 items-center justify-center rounded-sm border ${frameSizeClass} ${
            isDark
              ? "border-white/25 bg-[#0B1F33] print:border-slate-900 print:bg-white"
              : "border-[#0F2942]/30 bg-[#FAF9F6] transition-colors duration-150 ease-out group-hover:border-[#0F2942]/50 print:border-slate-900 print:bg-white"
          }`}
        >
          <MeridianCrest
            sizePx={crestPx}
            tone={isDark ? "dark" : "light"}
          />
        </span>
      )}

      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2">
          <span className={`truncate ${nameClass} ${nameSizeClass}`}>
            {brand.tradeName}
          </span>
          {brand.isPartTimeRA && isHeader ? (
            <StatusBadge variant="neutral">Part-Time RA</StatusBadge>
          ) : null}
        </span>
        {showRegNo ? (
          <span translate="no" className={regClass}>SEBI Reg: {brand.sebiRegNo}</span>
        ) : null}
      </span>
    </span>
  );
}

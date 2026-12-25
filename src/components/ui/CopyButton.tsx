"use client";

import { useEffect, useRef, useState } from "react";

export interface CopyButtonProps {
  /** Exact text value placed into the clipboard on click. */
  value: string;
  label?: string;
  copiedLabel?: string;
  ariaLabel?: string;
  className?: string;
}

/** Accessible 1-click copy control with inline status announcement (`no-print`). */
export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  ariaLabel,
  className = "",
}: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    let didCopy = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        didCopy = document.execCommand("copy");
      } catch {
        didCopy = false;
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    if (!didCopy) {
      setStatus("failed");
      timerRef.current = window.setTimeout(() => {
        setStatus("idle");
        timerRef.current = null;
      }, 3000);
      return;
    }

    setStatus("copied");
    timerRef.current = window.setTimeout(() => {
      setStatus("idle");
      timerRef.current = null;
    }, 2000);
  }

  const copied = status === "copied";
  const failed = status === "failed";

  return (
    <span className={`no-print inline-flex shrink-0 items-center ${className}`.trim()}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={ariaLabel ?? `${label} ${value}`}
        className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none ${
          copied
            ? "border-emerald-300 bg-[#ECFDF5] text-[#065F46]"
            : failed
              ? "border-red-300 bg-red-50 text-red-900"
              : "border-slate-300 bg-white text-slate-900 hover:border-[#0F2942] hover:bg-slate-50"
        }`}
      >
        {copied ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className="h-3.5 w-3.5 shrink-0"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m3.25 8.5 3 3 6.5-7"
            />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className="h-3.5 w-3.5 shrink-0"
          >
            <rect x="5.5" y="5.5" width="7.25" height="7.25" rx="1.25" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.25 10.5V4a.75.75 0 0 1 .75-.75h6.5"
            />
          </svg>
        )}
        <span>{copied ? copiedLabel : failed ? "Copy failed" : label}</span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied
          ? `${copiedLabel} to clipboard`
          : failed
            ? "Copy failed — select text manually"
            : ""}
      </span>
    </span>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAccessibilityPrefs } from "@/components/accessibility/AccessibilityProvider";

/**
 * Floating first-party IS 17802 display preferences trigger and dialog popover (`z-30`).
 * Stays cleanly beneath the `z-40` mobile navigation drawer and `z-50` OnboardingModal.
 */
export function AccessibilityToolbar() {
  const {
    textScalePercent,
    canDecrease,
    canIncrease,
    highContrast,
    isDefault,
    decreaseText,
    resetText,
    increaseText,
    toggleHighContrast,
    resetAll,
  } = useAccessibilityPrefs();

  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node | null;
      if (
        !target ||
        panelRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      ) {
        return;
      }
      setIsOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div className="no-print">
      {isOpen ? (
        <div
          ref={panelRef}
          id="a11y-preferences-panel"
          role="dialog"
          aria-labelledby="a11y-panel-title"
          className="fixed right-4 bottom-[68px] z-30 w-[calc(100vw-2rem)] max-w-[320px] overflow-hidden rounded-lg border border-slate-300 border-t-2 border-t-[#0F2942] bg-white shadow-xl"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-[#FAF9F6] px-4 py-2.5">
            <h2
              id="a11y-panel-title"
              className="font-serif text-base font-semibold text-slate-900"
            >
              Display Preferences
            </h2>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Close display preferences"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-md border border-border-strong bg-white text-slate-900 transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="space-y-4 p-4">
            {/* Text Size Controls */}
            <div>
              <p className="mb-2 text-xs font-semibold tracking-wide text-slate-700 uppercase">
                Text Size
              </p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={decreaseText}
                  disabled={!canDecrease}
                  aria-label="Decrease text size"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border-strong bg-white px-2 text-sm font-semibold text-[#0F2942] transition-colors duration-150 ease-out hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={resetText}
                  aria-label="Reset text size to 100%"
                  className="inline-flex min-h-[44px] flex-col items-center justify-center rounded-md border border-border-strong bg-[#FAF9F6] px-2 text-xs font-semibold text-[#0F2942] transition-colors duration-150 ease-out hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <span className="leading-none">A</span>
                  <span className="mt-0.5 font-mono text-[10px] leading-none tabular-nums">
                    {textScalePercent}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={increaseText}
                  disabled={!canIncrease}
                  aria-label="Increase text size"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border-strong bg-white px-2 text-sm font-semibold text-[#0F2942] transition-colors duration-150 ease-out hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  A+
                </button>
              </div>
            </div>

            {/* High-Contrast Switch */}
            <div className="border-t border-slate-200 pt-3.5">
              <button
                type="button"
                role="switch"
                aria-checked={highContrast}
                onClick={toggleHighContrast}
                className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-md border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none ${
                  highContrast
                    ? "border-[#0F2942] bg-[#0F2942] text-white hover:bg-[#163A5C]"
                    : "border-border-strong bg-white text-[#0F2942] hover:bg-slate-50"
                }`}
              >
                <span>High-Contrast Mode</span>
                <span
                  className={`font-mono text-xs uppercase ${
                    highContrast ? "text-white" : "text-slate-700"
                  }`}
                >
                  {highContrast ? "Active" : "Off"}
                </span>
              </button>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
              <button
                type="button"
                onClick={resetAll}
                disabled={isDefault}
                className="inline-flex min-h-[44px] items-center rounded-sm text-xs font-medium text-slate-700 underline underline-offset-4 transition-colors duration-150 ease-out hover:text-slate-900 disabled:cursor-not-allowed disabled:no-underline disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Reset to Defaults
              </button>
              <Link
                href="/accessibility"
                onClick={() => setIsOpen(false)}
                className="inline-flex min-h-[44px] items-center rounded-sm text-xs font-medium text-blue-700 underline underline-offset-4 transition-colors duration-150 ease-out hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Accessibility Statement
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Display and accessibility preferences"
        aria-expanded={isOpen}
        aria-controls="a11y-preferences-panel"
        className="paper-elevation fixed right-4 bottom-4 z-30 inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-[#0F2942] shadow-md transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        <span className="font-serif text-base font-semibold leading-none">
          Aa
        </span>
        <span>Display</span>
        {!isDefault ? (
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[#B58D3D]"
          />
        ) : null}
      </button>
    </div>
  );
}

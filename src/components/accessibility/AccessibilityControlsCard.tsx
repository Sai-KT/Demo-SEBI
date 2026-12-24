"use client";

import { useAccessibilityPrefs } from "@/components/accessibility/AccessibilityProvider";

/** Inline IS 17802 Display & Reading Preferences card mounted on `/accessibility`. */
export function AccessibilityControlsCard() {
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

  return (
    <section
      aria-labelledby="display-preferences-heading"
      className="no-print overflow-hidden rounded-lg border border-slate-200 border-t-2 border-t-[#0F2942] bg-[#FAF9F6] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-slate-600 uppercase">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D]"
            />
            <span>IS 17802 Utility</span>
          </p>
          <h2
            id="display-preferences-heading"
            className="mt-1.5 font-serif text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl"
          >
            Display &amp; Reading Preferences
          </h2>
        </div>

        <button
          type="button"
          onClick={resetAll}
          disabled={isDefault}
          className="inline-flex min-h-[44px] items-center rounded-sm text-xs font-medium text-slate-700 underline underline-offset-4 transition-colors duration-150 ease-out hover:text-slate-900 disabled:cursor-not-allowed disabled:no-underline disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Reset to Defaults
        </button>
      </div>

      <p className="mt-2 max-w-prose text-sm leading-6 text-slate-700">
        Adjust root text size or enable high-contrast presentation. Preferences
        are stored locally in your browser and synchronized with the{" "}
        <strong>Aa · Display</strong> control on every page.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-wide text-slate-700 uppercase">
            Text Size ({textScalePercent})
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={decreaseText}
              disabled={!canDecrease}
              aria-label="Decrease text size"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border-strong bg-white px-3 text-sm font-semibold text-[#0F2942] transition-colors duration-150 ease-out hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              A-
            </button>
            <button
              type="button"
              onClick={resetText}
              aria-label="Reset text size to 100%"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border-strong bg-white px-3 text-sm font-semibold text-[#0F2942] transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              A ({textScalePercent})
            </button>
            <button
              type="button"
              onClick={increaseText}
              disabled={!canIncrease}
              aria-label="Increase text size"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border-strong bg-white px-3 text-sm font-semibold text-[#0F2942] transition-colors duration-150 ease-out hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              A+
            </button>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold tracking-wide text-slate-700 uppercase">
            Contrast
          </p>
          <button
            type="button"
            role="switch"
            aria-checked={highContrast}
            onClick={toggleHighContrast}
            className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-md border px-4 py-2 text-sm font-medium transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none ${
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
      </div>
    </section>
  );
}

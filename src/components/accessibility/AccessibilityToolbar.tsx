"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAccessibilityPrefs } from "@/components/accessibility/AccessibilityProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { translations } from "@/data/translations";

/**
 * Floating bottom-right utility dock (`z-30`, strictly below `z-40` mobile drawer
 * and `z-50` OnboardingModal) housing `EN | हिंदी` and `Aa · Display`.
 */
export function AccessibilityToolbar() {
  const { lang, toggleLang } = useLanguage();
  const a11y = translations[lang].a11yDock;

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
          className="paper-elevation-lg fixed right-4 bottom-[70px] z-30 w-[calc(100vw-2rem)] max-w-[320px] overflow-hidden rounded-lg border border-slate-300 border-t-2 border-t-[#0F2942] bg-white"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-[#FAF9F6] px-4 py-2.5">
            <h2
              id="a11y-panel-title"
              className="font-serif text-base font-semibold text-slate-900"
            >
              {a11y.panelTitle}
            </h2>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label={a11y.closeAria}
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-md border border-border-strong bg-white text-slate-900 transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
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
              <p className="mb-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-slate-700 uppercase">
                {a11y.textSize}
              </p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={decreaseText}
                  disabled={!canDecrease}
                  aria-label={a11y.decreaseAria}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border border-border-strong bg-white px-2 text-sm font-semibold text-[#0F2942] transition-colors duration-150 ease-out hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={resetText}
                  aria-label={a11y.resetTextAria}
                  className="inline-flex min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-md border border-border-strong bg-[#FAF9F6] px-2 text-xs font-semibold text-[#0F2942] transition-colors duration-150 ease-out hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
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
                  aria-label={a11y.increaseAria}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border border-border-strong bg-white px-2 text-sm font-semibold text-[#0F2942] transition-colors duration-150 ease-out hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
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
                className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-md border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none ${
                  highContrast
                    ? "border-[#0F2942] bg-[#0F2942] text-white hover:bg-[#163A5C]"
                    : "border-border-strong bg-white text-[#0F2942] hover:bg-slate-50"
                }`}
              >
                <span>{a11y.highContrastMode}</span>
                <span
                  className={`font-mono text-xs uppercase ${
                    highContrast ? "text-white" : "text-slate-700"
                  }`}
                >
                  {highContrast ? a11y.active : a11y.off}
                </span>
              </button>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
              <button
                type="button"
                onClick={resetAll}
                disabled={isDefault}
                className="inline-flex min-h-[44px] cursor-pointer items-center rounded-sm text-xs font-medium text-slate-700 underline underline-offset-4 transition-colors duration-150 ease-out hover:text-slate-900 disabled:cursor-not-allowed disabled:no-underline disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {a11y.resetAll}
              </button>
              <Link
                href="/accessibility"
                onClick={() => setIsOpen(false)}
                className="inline-flex min-h-[44px] cursor-pointer items-center rounded-sm text-xs font-medium text-blue-700 underline underline-offset-4 transition-colors duration-150 ease-out hover:text-blue-900 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {a11y.statementLink}
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {/* Unified Utility Capsule (no overflow-hidden so focus-visible rings & HC outlines never clip) */}
      <div className="paper-elevation fixed right-4 bottom-4 z-30 flex max-w-[calc(100vw-2rem)] items-center rounded-lg border border-slate-300 bg-white">
        <button
          type="button"
          onClick={toggleLang}
          aria-label={
            lang === "en"
              ? "Switch language to Hindi (हिंदी)"
              : "भाषा अंग्रेज़ी (English) में बदलें"
          }
          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1 rounded-l-[7px] bg-white px-2.5 text-xs font-semibold whitespace-nowrap text-[#0F2942] transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:relative focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none sm:gap-1.5 sm:px-3.5 sm:text-sm"
        >
          <span
            lang="en"
            className={lang === "en" ? "font-bold text-[#0F2942]" : "font-normal text-slate-600"}
          >
            EN
          </span>
          <span aria-hidden="true" className="text-slate-400">
            |
          </span>
          <span
            lang="hi"
            className={lang === "hi" ? "font-bold text-[#0F2942]" : "font-normal text-slate-600"}
          >
            हिंदी
          </span>
        </button>

        <span
          aria-hidden="true"
          className="h-6 w-px shrink-0 bg-slate-200"
        />

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={a11y.displayAriaLabel}
          aria-expanded={isOpen}
          aria-controls="a11y-preferences-panel"
          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-r-[7px] bg-white px-2.5 text-xs font-medium whitespace-nowrap text-[#0F2942] transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:relative focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none sm:gap-2 sm:px-3.5 sm:text-sm"
        >
          <span
            lang="en"
            className="font-serif text-base font-semibold leading-none"
          >
            Aa
          </span>
          <span>{a11y.displayBtn}</span>
          {!isDefault ? (
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#B58D3D]"
            />
          ) : null}
        </button>
      </div>
    </div>
  );
}

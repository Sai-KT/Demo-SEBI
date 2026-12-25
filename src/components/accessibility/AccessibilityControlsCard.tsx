"use client";

import { useAccessibilityPrefs } from "@/components/accessibility/AccessibilityProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { translations } from "@/data/translations";

/** Inline IS 17802 Display, Reading & Language Preferences card mounted on `/accessibility`. */
export function AccessibilityControlsCard() {
  const { lang, setLang } = useLanguage();
  const t = translations[lang].a11yDock;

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
      className="paper-elevation no-print overflow-hidden rounded-lg border border-slate-300 border-t-2 border-t-[#0F2942] bg-[#FAF9F6] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-slate-600 uppercase">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58D3D]"
            />
            <span>{t.inlineEyebrow}</span>
          </p>
          <h2
            id="display-preferences-heading"
            className="mt-1.5 font-serif text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl"
          >
            {t.inlineTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={resetAll}
          disabled={isDefault}
          className="inline-flex min-h-[44px] items-center rounded-sm text-xs font-medium text-slate-700 underline underline-offset-4 transition-colors duration-150 ease-out hover:text-slate-900 disabled:cursor-not-allowed disabled:no-underline disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {t.resetAll}
        </button>
      </div>

      <p className="mt-2 max-w-prose text-sm leading-6 text-slate-700">
        {t.inlineIntro}
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <p className="mb-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-slate-700 uppercase">
            {t.textSize} ({textScalePercent})
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={decreaseText}
              disabled={!canDecrease}
              aria-label={t.decreaseAria}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border border-border-strong bg-white px-2 text-sm font-semibold text-[#0F2942] transition-colors duration-150 ease-out hover:border-[#0F2942] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              A-
            </button>
            <button
              type="button"
              onClick={resetText}
              aria-label={t.resetTextAria}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border border-border-strong bg-white px-2 text-xs font-semibold text-[#0F2942] transition-colors duration-150 ease-out hover:border-[#0F2942] hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              A ({textScalePercent})
            </button>
            <button
              type="button"
              onClick={increaseText}
              disabled={!canIncrease}
              aria-label={t.increaseAria}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border border-border-strong bg-white px-2 text-sm font-semibold text-[#0F2942] transition-colors duration-150 ease-out hover:border-[#0F2942] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              A+
            </button>
          </div>
        </div>

        <div>
          <p className="mb-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-slate-700 uppercase">
            {t.contrastLabel}
          </p>
          <button
            type="button"
            role="switch"
            aria-checked={highContrast}
            onClick={toggleHighContrast}
            className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-md border px-4 py-2 text-sm font-medium transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none ${
              highContrast
                ? "border-[#0F2942] bg-[#0F2942] text-white hover:bg-[#163A5C]"
                : "border-border-strong bg-white text-[#0F2942] hover:border-[#0F2942] hover:bg-slate-50"
            }`}
          >
            <span>{t.highContrastMode}</span>
            <span
              className={`font-mono text-xs uppercase ${
                highContrast ? "text-white" : "text-slate-700"
              }`}
            >
              {highContrast ? t.active : t.off}
            </span>
          </button>
        </div>

        <div>
          <p className="mb-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-slate-700 uppercase">
            {t.languageHeading}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              aria-pressed={lang === "en"}
              onClick={() => setLang("en")}
              className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border px-3 text-sm font-semibold transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none ${
                lang === "en"
                  ? "border-[#0F2942] bg-[#0F2942] text-white hover:bg-[#163A5C]"
                  : "border-border-strong bg-white text-[#0F2942] hover:border-[#0F2942] hover:bg-slate-50"
              }`}
            >
              <span lang="en">English</span>
            </button>
            <button
              type="button"
              aria-pressed={lang === "hi"}
              onClick={() => setLang("hi")}
              className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border px-3 text-sm font-semibold transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none ${
                lang === "hi"
                  ? "border-[#0F2942] bg-[#0F2942] text-white hover:bg-[#163A5C]"
                  : "border-border-strong bg-white text-[#0F2942] hover:border-[#0F2942] hover:bg-slate-50"
              }`}
            >
              <span lang="hi">हिंदी</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

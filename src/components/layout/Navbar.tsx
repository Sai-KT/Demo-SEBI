"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { translations } from "@/data/translations";

type NavKey =
  | "home"
  | "pricing"
  | "research"
  | "charter"
  | "complaints"
  | "grievance"
  | "disclosures"
  | "contact";

interface NavItem {
  key: NavKey;
  href: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { key: "home", href: "/" },
  { key: "pricing", href: "/pricing" },
  { key: "research", href: "/research" },
  { key: "charter", href: "/investor-charter" },
  { key: "complaints", href: "/complaints-data" },
  { key: "grievance", href: "/grievance-redressal" },
  { key: "disclosures", href: "/disclosures" },
  { key: "contact", href: "/contact" },
];

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Sticky institutional header with config-driven brand lockup and keyboard-accessible mobile drawer. */
export function Navbar() {
  const pathname = usePathname() ?? "/";
  const { lang, setLang } = useLanguage();
  const navCopy = translations[lang].nav;
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let rafId: number | null = null;

    function applyScrollChrome() {
      rafId = null;
      const header = headerRef.current;
      if (header) {
        header.classList.toggle(
          "shadow-[0_1px_12px_-4px_rgba(15,41,66,0.10)]",
          window.scrollY > 8,
        );
      }

      const bar = progressBarRef.current;
      if (!bar) {
        return;
      }
      if (prefersReducedMotion) {
        bar.style.transform = "scaleX(0)";
        return;
      }
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    function scheduleUpdate() {
      if (rafId !== null) {
        return;
      }
      rafId = window.requestAnimationFrame(applyScrollChrome);
    }

    applyScrollChrome();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isDrawerOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm transition-shadow duration-200 ease-out print:shadow-none"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-6 lg:px-8 lg:py-2.5">
        <Link
          href="/"
          onClick={() => setIsDrawerOpen(false)}
          className="group min-w-0 cursor-pointer rounded-md focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <BrandLogo surface="light" showRegNo={true} size="header" />
        </Link>

        <nav
          aria-label={navCopy.ariaLabel}
          className="no-print hidden items-center lg:flex lg:gap-4 xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[44px] cursor-pointer items-center border-b-2 px-0.5 text-sm whitespace-nowrap transition-colors duration-150 ease-out focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 focus-visible:outline-none ${
                  active
                    ? "border-[#1D4ED8] font-semibold text-[#0F2942]"
                    : "relative border-transparent font-medium text-slate-700 after:pointer-events-none after:absolute after:right-0 after:bottom-[-2px] after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#0F2942] after:transition-transform after:duration-200 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#0F2942] hover:after:scale-x-100 focus-visible:after:scale-x-100"
                }`}
              >
                {navCopy[item.key]}
              </Link>
            );
          })}
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          aria-expanded={isDrawerOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={isDrawerOpen ? navCopy.closeMenu : navCopy.openMenu}
          onClick={() => setIsDrawerOpen((prev) => !prev)}
          className="no-print inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-md border border-border-strong bg-white text-slate-900 transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 focus-visible:outline-none lg:hidden"
        >
          {isDrawerOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          )}
        </button>
      </div>

      {isDrawerOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label={navCopy.mobileAriaLabel}
          className="no-print max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white lg:hidden"
        >
          <ul className="mx-auto max-w-6xl space-y-1 px-4 py-3 sm:px-6">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsDrawerOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-md border-l-4 px-3 py-2 text-base transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 focus-visible:outline-none ${
                      active
                        ? "border-[#1D4ED8] bg-slate-50 font-semibold text-[#0F2942]"
                        : "border-transparent font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0F2942]"
                    }`}
                  >
                    {navCopy[item.key]}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mx-auto flex max-w-6xl items-center justify-between border-t border-slate-200 px-4 py-3 sm:px-6">
            <span className="text-xs font-semibold tracking-wide text-slate-700 uppercase">
              {navCopy.languageLabel}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-pressed={lang === "en"}
                onClick={() => setLang("en")}
                className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-md border px-3.5 text-xs font-semibold transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none ${
                  lang === "en"
                    ? "border-[#0F2942] bg-[#0F2942] text-white"
                    : "border-border-strong bg-white text-[#0F2942] hover:bg-slate-50"
                }`}
              >
                <span lang="en">EN</span>
              </button>
              <button
                type="button"
                aria-pressed={lang === "hi"}
                onClick={() => setLang("hi")}
                className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-md border px-3.5 text-xs font-semibold transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:outline-none ${
                  lang === "hi"
                    ? "border-[#0F2942] bg-[#0F2942] text-white"
                    : "border-border-strong bg-white text-[#0F2942] hover:bg-slate-50"
                }`}
              >
                <span lang="hi">हिंदी</span>
              </button>
            </div>
          </div>
        </nav>
      ) : null}

      <div
        ref={progressBarRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
        className="no-print pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#B58D3D] motion-reduce:hidden"
      />
    </header>
  );
}

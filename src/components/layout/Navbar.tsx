"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { clientConfig } from "@/config/clientConfig";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Plans & Fees", href: "/pricing" },
  { label: "Investor Charter", href: "/investor-charter" },
  { label: "Complaints", href: "/complaints-data" },
  { label: "Disclosures", href: "/disclosures" },
  { label: "Grievance", href: "/grievance-redressal" },
];

function getBrandMonogram(tradeName: string): string {
  const words = tradeName
    .split(/\s+/)
    .map((word) => word.replace(/[^A-Za-z0-9]/g, ""))
    .filter(Boolean);

  if (words.length === 0) {
    return "RA";
  }

  return words
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Sticky institutional header with typographic monogram and keyboard-accessible mobile drawer. */
export function Navbar() {
  const pathname = usePathname() ?? "/";
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  const monogram = getBrandMonogram(clientConfig.brand.tradeName);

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
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3 rounded-md focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0F2942] font-serif text-sm font-semibold tracking-wider text-white transition-colors duration-150 ease-out group-hover:bg-[#163A5C] print:border print:border-slate-900 print:bg-white print:text-slate-900"
          >
            {monogram}
          </span>
          <span className="min-w-0">
            <span className="flex flex-wrap items-center gap-2">
              <span className="truncate font-serif text-base font-semibold text-slate-900 sm:text-lg">
                {clientConfig.brand.tradeName}
              </span>
              {clientConfig.brand.isPartTimeRA ? (
                <StatusBadge variant="neutral">Part-Time RA</StatusBadge>
              ) : null}
            </span>
            <span className="block font-mono text-xs text-slate-600 tabular-nums">
              SEBI Reg: {clientConfig.brand.sebiRegNo}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="no-print hidden items-center gap-5 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`border-b-2 px-0.5 py-2 text-sm whitespace-nowrap transition-colors duration-150 ease-out focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 focus-visible:outline-none ${
                  active
                    ? "border-[#1D4ED8] font-semibold text-[#0F2942]"
                    : "border-transparent font-medium text-slate-700 hover:border-slate-300 hover:text-[#0F2942]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          aria-expanded={isDrawerOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={
            isDrawerOpen ? "Close navigation menu" : "Open navigation menu"
          }
          onClick={() => setIsDrawerOpen((prev) => !prev)}
          className="no-print inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-900 transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 focus-visible:outline-none lg:hidden"
        >
          {isDrawerOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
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
              strokeWidth={1.75}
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
          aria-label="Mobile navigation"
          className="no-print border-t border-slate-200 bg-white lg:hidden"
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
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

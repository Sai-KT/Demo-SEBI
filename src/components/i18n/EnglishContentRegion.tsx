"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

/**
 * Marks verbatim English statutory/methodology content regions with `lang="en"`
 * when the interface language is Hindi (WCAG 3.1.2 Language of Parts).
 */
export function EnglishContentRegion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { isHindi } = useLanguage();
  return (
    <div lang={isHindi ? "en" : undefined} className={className}>
      {children}
    </div>
  );
}

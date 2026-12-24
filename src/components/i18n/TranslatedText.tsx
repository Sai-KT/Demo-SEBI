"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";

export interface TProps {
  en: string;
  hi: string;
}

/** Tiny inline client helper keeping Server Component `page.tsx` routes static and lean. */
export function T({ en, hi }: TProps) {
  const { isHindi } = useLanguage();
  return <>{isHindi ? hi : en}</>;
}

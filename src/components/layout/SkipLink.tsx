"use client";

import { useI18n } from "@/i18n/LanguageProvider";

export function SkipLink() {
  const { t } = useI18n();

  return (
    <a
      href="#content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-lime focus:px-4 focus:py-3 focus:font-semibold focus:text-ink"
    >
      {t.common.skip}
    </a>
  );
}

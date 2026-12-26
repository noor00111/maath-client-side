"use client";

import { useI18n } from "@/i18n/LanguageProvider";

export function DateTile({ date }: { date: string }) {
  const { f } = useI18n();
  const parts = f.dayParts(date);

  return (
    <div className="flex w-15 shrink-0 flex-col items-center overflow-hidden rounded-xl border border-line bg-white text-center">
      <span className="w-full bg-pitch py-0.5 text-xs font-semibold text-white">{parts.month}</span>
      <span className="pt-1 font-display text-2xl leading-none font-semibold">{parts.day}</span>
      <span className="pb-1 text-xs text-ink-soft">{parts.weekday}</span>
    </div>
  );
}

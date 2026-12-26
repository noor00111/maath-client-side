"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

export function Logo({ light = false }: { light?: boolean }) {
  const { t } = useI18n();

  return (
    <Link
      href="/"
      rel="home"
      className={cn(
        "inline-flex items-center gap-2.5 font-display text-2xl leading-none font-semibold",
        light ? "text-white" : "text-ink",
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8">
        <rect width="32" height="32" rx="9" className={light ? "fill-lime" : "fill-pitch"} />
        <path
          d="M6 9h20v14H6zM16 9v14M16 13a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
          fill="none"
          strokeWidth="1.7"
          className={light ? "stroke-pitch-deep" : "stroke-lime"}
        />
      </svg>
      <span className="translate-y-px">{t.brand}</span>
    </Link>
  );
}

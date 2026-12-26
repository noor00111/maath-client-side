"use client";

import { Icon } from "@/components/ui/Icon";
import { LANG_COOKIE } from "@/i18n/config";
import { useI18n } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

const ONE_YEAR = 60 * 60 * 24 * 365;

export function LanguageSwitch({ className }: { className?: string }) {
  const { lang, t } = useI18n();
  const next = lang === "en" ? "bn" : "en";

  const change = () => {
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
    window.location.reload();
  };

  return (
    <button
      type="button"
      onClick={change}
      title={t.language.switchLabel}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-xl px-3 font-medium transition-colors hover:bg-surface",
        className,
      )}
    >
      <Icon name="globe" />
      <span lang={next}>{t.language.switchTo}</span>
    </button>
  );
}

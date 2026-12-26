"use client";

import { useEffect } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { Button, ButtonLink } from "@/components/ui/Button";

type RouteErrorProps = {
  error: unknown;
  retry: () => void;
};

export function RouteError({ error, retry }: RouteErrorProps) {
  const { t } = useI18n();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="flex max-w-2xl flex-col items-start gap-4 py-10">
      <p className="rounded-full bg-danger/10 px-3 py-1 text-sm font-semibold text-danger">{t.errors.broke}</p>
      <h1 className="title-lg">{t.errors.pageTitle}</h1>
      <p className="text-lg text-ink-soft">{t.errors.pageText}</p>
      <div className="mt-2 flex flex-wrap gap-3">
        <Button size="lg" onClick={retry}>
          {t.common.tryAgain}
        </Button>
        <ButtonLink href="/" size="lg" variant="ghost">
          {t.common.goHome}
        </ButtonLink>
      </div>
    </div>
  );
}

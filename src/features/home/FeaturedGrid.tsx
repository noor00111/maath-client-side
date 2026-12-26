"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { TurfCard, TurfCardSkeleton } from "@/features/turfs/components/TurfCard";
import { useTurfs } from "@/features/turfs/useTurfs";

const newest = { sort: "newest", page: 1 } as const;

export function FeaturedGrid() {
  const { t } = useI18n();
  const { data, isPending, isError } = useTurfs(newest, 4);

  if (isError) {
    return (
      <EmptyState
        className="mt-10"
        title={t.home.featured.failed}
        message={t.home.featured.failedText}
        action={<ButtonLink href="/turfs">{t.home.featured.browse}</ButtonLink>}
      />
    );
  }

  if (!isPending && data.turfs.length === 0) {
    return <EmptyState className="mt-10" title={t.home.featured.empty} message={t.home.featured.emptyText} />;
  }

  return (
    <>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-busy={isPending}>
        {isPending
          ? Array.from({ length: 4 }, (_, index) => (
              <li key={index}>
                <TurfCardSkeleton />
              </li>
            ))
          : data.turfs.map((turf) => (
              <li key={turf.id} className="flex">
                <TurfCard turf={turf} />
              </li>
            ))}
      </ul>
      <p className="mt-4 text-sm text-ink-soft">{t.home.featured.sample}</p>
    </>
  );
}

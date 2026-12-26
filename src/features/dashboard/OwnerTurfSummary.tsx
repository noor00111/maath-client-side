"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { TurfImage } from "@/features/turfs/components/TurfImage";
import { useMyTurfs } from "@/features/turfs/useTurfs";
import { useI18n } from "@/i18n/LanguageProvider";
import { errorMessage } from "@/lib/api";
import { Panel } from "./Panel";
import { PanelLink } from "./PanelLink";

export function OwnerTurfSummary() {
  const { t, f } = useI18n();
  const { data: turfs, isPending, isError, error, refetch } = useMyTurfs();

  if (isPending) return <Skeleton className="h-60" />;
  if (isError) return <ErrorState message={errorMessage(error, t.myTurfs.loadFailed)} onRetry={() => refetch()} />;

  if (turfs.length === 0) {
    return (
      <EmptyState
        title={t.myTurfs.empty}
        message={t.owner.noTurfsText}
        action={<ButtonLink href="/dashboard/owner/turfs/new">{t.myTurfs.add}</ButtonLink>}
      />
    );
  }

  const listed = turfs.filter((turf) => turf.isActive).length;

  return (
    <Panel
      title={t.owner.turfs}
      text={t.myTurfs.summary(f.num(listed), f.num(turfs.length - listed))}
      action={<PanelLink href="/dashboard/owner/turfs">{t.owner.manage}</PanelLink>}
    >
      <ul className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {turfs.slice(0, 4).map((turf) => (
          <li key={turf.id}>
            <Link
              href={`/dashboard/owner/turfs/${turf.id}/edit`}
              aria-label={t.myTurfs.editOne(turf.name)}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-line transition-colors hover:border-pitch"
            >
              <span className="relative block aspect-[2/1] w-full overflow-hidden bg-surface">
                <TurfImage
                  src={turf.images[0]}
                  alt=""
                  sport={turf.sports[0] ?? "football"}
                  sizes="(min-width: 1280px) 16rem, 50vw"
                />
              </span>
              <span className="flex flex-1 flex-col p-3">
                <span className="font-semibold [overflow-wrap:anywhere]">{turf.name}</span>
                <span className="text-sm text-ink-soft">
                  {f.taka(turf.pricePerHour)}
                  {t.common.perHour}
                  {!turf.isActive && ` · ${t.myTurfs.hidden}`}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

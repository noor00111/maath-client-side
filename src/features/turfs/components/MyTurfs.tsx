"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { useI18n } from "@/i18n/LanguageProvider";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import type { Turf } from "../turf.types";
import { useMyTurfs, useUpdateTurf } from "../useTurfs";
import { DeleteTurfDialog } from "./DeleteTurfDialog";
import { TurfImage } from "./TurfImage";
import { DashboardHeading } from "@/features/dashboard/DashboardHeading";

function StatusPill({ active }: { active: boolean }) {
  const { t } = useI18n();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold",
        active ? "bg-mint text-ink" : "bg-surface text-ink-soft",
      )}
    >
      <span aria-hidden="true" className={cn("size-2 rounded-full", active ? "bg-pitch" : "bg-ink-soft/50")} />
      {active ? t.myTurfs.listed : t.myTurfs.hidden}
    </span>
  );
}

function TurfRow({ turf, onDelete }: { turf: Turf; onDelete: (turf: Turf) => void }) {
  const { t, f, known } = useI18n();
  const update = useUpdateTurf();

  const toggle = () =>
    update.mutate(
      { id: turf.id, payload: { isActive: !turf.isActive } },
      {
        onSuccess: (saved) =>
          toast.success(saved.isActive ? t.myTurfs.listedAgain(saved.name) : t.myTurfs.nowHidden(saved.name)),
        onError: (error) => toast.error(known(errorMessage(error))),
      },
    );

  return (
    <li className="card flex flex-col gap-5 p-4 sm:flex-row sm:items-center sm:p-5">
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl bg-surface sm:w-36">
        <TurfImage
          src={turf.images[0]}
          alt=""
          sport={turf.sports[0] ?? "football"}
          sizes="(min-width: 640px) 9rem, 100vw"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 className="title-sm [overflow-wrap:anywhere]">{turf.name}</h2>
          <StatusPill active={turf.isActive} />
        </div>
        <p className="text-ink-soft">
          {t.areas[turf.area] ?? turf.area}, {turf.address} · {turf.sports.map((sport) => t.sports[sport]).join(", ")}
        </p>
        <p className="text-ink-soft">
          <span className="font-semibold text-ink">{f.taka(turf.pricePerHour)}</span>
          {t.common.perHour} · {f.openHours(turf.openHour, turf.closeHour)}
        </p>
      </div>
      <div className="flex flex-wrap gap-2 sm:justify-end">
        {turf.isActive && (
          <ButtonLink href={`/turfs/${turf.slug}`} variant="ghost" aria-label={t.myTurfs.viewOne(turf.name)}>
            {t.myTurfs.view}
          </ButtonLink>
        )}
        <ButtonLink
          href={`/dashboard/owner/turfs/${turf.id}/edit`}
          variant="outline"
          aria-label={t.myTurfs.editOne(turf.name)}
        >
          {t.myTurfs.edit}
        </ButtonLink>
        <Button variant="ghost" onClick={toggle} disabled={update.isPending}>
          {turf.isActive ? t.myTurfs.hide : t.myTurfs.show}
        </Button>
        <Button variant="ghostDanger" onClick={() => onDelete(turf)} aria-label={t.myTurfs.deleteOne(turf.name)}>
          {t.myTurfs.delete}
        </Button>
      </div>
    </li>
  );
}

export function MyTurfs() {
  const { t, f } = useI18n();
  const { data: turfs, isPending, isError, error, refetch } = useMyTurfs();
  const [deleting, setDeleting] = useState<Turf | null>(null);

  return (
    <div className="flex flex-col gap-8">
      <DashboardHeading
        title={t.myTurfs.title}
        description={t.myTurfs.text}
        action={<ButtonLink href="/dashboard/owner/turfs/new">{t.myTurfs.add}</ButtonLink>}
      />

      {isPending ? (
        <div aria-busy="true" aria-label={t.myTurfs.loading} className="flex flex-col gap-4">
          <Skeleton className="h-36 rounded-2xl" />
          <Skeleton className="h-36 rounded-2xl" />
        </div>
      ) : isError ? (
        <ErrorState message={errorMessage(error, t.myTurfs.loadFailed)} onRetry={() => refetch()} />
      ) : turfs.length === 0 ? (
        <EmptyState
          title={t.myTurfs.empty}
          message={t.myTurfs.emptyText}
          action={<ButtonLink href="/dashboard/owner/turfs/new">{t.myTurfs.add}</ButtonLink>}
        />
      ) : (
        <>
          <p className="text-ink-soft">
            {t.myTurfs.summary(
              f.num(turfs.filter((turf) => turf.isActive).length),
              f.num(turfs.filter((turf) => !turf.isActive).length),
            )}{" "}
            <Link href="/turfs" className="font-semibold text-ink underline underline-offset-4">
              {t.myTurfs.asPlayers}
            </Link>
          </p>
          <ul className="flex flex-col gap-4">
            {turfs.map((turf) => (
              <TurfRow key={turf.id} turf={turf} onDelete={setDeleting} />
            ))}
          </ul>
        </>
      )}

      <DeleteTurfDialog turf={deleting} onClose={() => setDeleting(null)} />
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import { formatHour, formatTaka } from "@/lib/format";
import { closingLabel, sportLabel } from "../turf.options";
import type { Turf } from "../turf.types";
import { useMyTurfs, useUpdateTurf } from "../useTurfs";
import { DeleteTurfDialog } from "./DeleteTurfDialog";
import { TurfImage } from "./TurfImage";

function StatusPill({ active }: { active: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold",
        active ? "bg-lime text-ink" : "bg-surface text-ink-soft",
      )}
    >
      <span aria-hidden="true" className={cn("size-2 rounded-full", active ? "bg-ink" : "bg-ink-soft/50")} />
      {active ? "Listed" : "Hidden"}
    </span>
  );
}

function TurfRow({ turf, onDelete }: { turf: Turf; onDelete: (turf: Turf) => void }) {
  const update = useUpdateTurf();

  const toggle = () =>
    update.mutate(
      { id: turf.id, payload: { isActive: !turf.isActive } },
      {
        onSuccess: (saved) => toast.success(saved.isActive ? `${saved.name} is listed again` : `${saved.name} is hidden`),
        onError: (error) => toast.error(errorMessage(error)),
      },
    );

  return (
    <li className="flex flex-col gap-5 rounded-3xl bg-white p-4 sm:flex-row sm:items-center sm:p-5">
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl bg-surface sm:w-36">
        <TurfImage src={turf.images[0]} alt="" sport={turf.sports[0] ?? "football"} sizes="(min-width: 640px) 9rem, 100vw" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 className="text-xl font-semibold [overflow-wrap:anywhere]">{turf.name}</h2>
          <StatusPill active={turf.isActive} />
        </div>
        <p className="text-ink-soft">
          {turf.area}, {turf.address} · {turf.sports.map((sport) => sportLabel[sport]).join(", ")}
        </p>
        <p className="text-ink-soft">
          <span className="font-semibold text-ink">{formatTaka(turf.pricePerHour)}</span>/hr · {formatHour(turf.openHour)} to{" "}
          {closingLabel(turf.closeHour)}
        </p>
      </div>
      <div className="flex flex-wrap gap-2 sm:justify-end">
        {turf.isActive && (
          <ButtonLink href={`/turfs/${turf.slug}`} variant="ghost" aria-label={`View ${turf.name}`}>
            View
          </ButtonLink>
        )}
        <ButtonLink href={`/dashboard/owner/turfs/${turf.id}/edit`} variant="outline" aria-label={`Edit ${turf.name}`}>
          Edit
        </ButtonLink>
        <Button variant="ghost" onClick={toggle} disabled={update.isPending}>
          {turf.isActive ? "Hide" : "Show"}
        </Button>
        <Button variant="ghost" onClick={() => onDelete(turf)} className="text-danger" aria-label={`Delete ${turf.name}`}>
          Delete
        </Button>
      </div>
    </li>
  );
}

export function MyTurfs() {
  const { data: turfs, isPending, isError, error, refetch } = useMyTurfs();
  const [deleting, setDeleting] = useState<Turf | null>(null);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-bold tracking-[-0.025em]">My turfs</h1>
          <p className="text-lg text-ink-soft">Edit prices and hours, or hide a turf for a while.</p>
        </div>
        <ButtonLink href="/dashboard/owner/turfs/new">Add a turf</ButtonLink>
      </div>

      {isPending ? (
        <div aria-busy="true" aria-label="Loading your turfs" className="flex flex-col gap-4">
          <Skeleton className="h-36 rounded-3xl" />
          <Skeleton className="h-36 rounded-3xl" />
        </div>
      ) : isError ? (
        <ErrorState message={errorMessage(error, "We couldn't load your turfs.")} onRetry={() => refetch()} />
      ) : turfs.length === 0 ? (
        <EmptyState
          title="No turfs yet"
          message="Add your first turf with its price and opening hours. Players can find it as soon as it's listed."
          action={<ButtonLink href="/dashboard/owner/turfs/new">Add a turf</ButtonLink>}
        />
      ) : (
        <>
          <p className="text-ink-soft">
            {turfs.filter((turf) => turf.isActive).length} listed, {turfs.filter((turf) => !turf.isActive).length} hidden.{" "}
            <Link href="/turfs" className="font-semibold text-ink underline underline-offset-4">
              See how players see them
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

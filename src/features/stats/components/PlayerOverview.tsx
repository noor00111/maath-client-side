"use client";

import { ButtonLink } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { HourRing } from "@/components/ui/HourRing";
import { Icon } from "@/components/ui/Icon";
import { PitchLines } from "@/components/ui/PitchLines";
import { Skeleton } from "@/components/ui/Skeleton";
import { useI18n } from "@/i18n/LanguageProvider";
import { errorMessage } from "@/lib/api";
import { addDays } from "@/lib/dates";
import { useToday } from "@/lib/useToday";
import type { PlayerStats } from "../stats.types";
import { usePlayerStats } from "../useStats";
import { StatCard, StatCardSkeleton } from "./StatCard";

function NextGame({ game }: { game: PlayerStats["nextGame"] }) {
  const { t, f } = useI18n();
  const today = useToday();

  if (!game) {
    return (
      <section
        aria-labelledby="next-title"
        className="floodlit relative isolate overflow-hidden rounded-[1.25rem] p-6 text-white sm:p-8"
      >
        <PitchLines className="-z-10" />
        <div className="flex flex-col items-start gap-3">
          <h2 id="next-title" className="title-md">
            {t.player.noGame}
          </h2>
          <p className="max-w-prose text-white/85">{t.player.noGameText}</p>
          <ButtonLink href="/turfs" variant="lime" className="mt-2">
            {t.common.findTurf}
          </ButtonLink>
        </div>
      </section>
    );
  }

  const date = game.bookingDate.slice(0, 10);
  let day = f.dayLong(date);
  if (date === today) day = t.common.today;
  else if (today && date === addDays(today, 1)) day = t.common.tomorrow;

  return (
    <section
      aria-labelledby="next-title"
      className="floodlit relative isolate overflow-hidden rounded-[1.25rem] p-6 text-white sm:p-8"
    >
      <PitchLines className="-z-10" />
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex min-w-0 flex-col items-start gap-5">
          <div>
            <h2 id="next-title" className="font-medium text-lime">
              {t.player.nextGame}
            </h2>
            <p className="title-lg mt-1">{day}</p>
            <p className="mt-1 text-xl text-white/90">{f.hourRange(game.startHour)}</p>
          </div>
          <p className="flex gap-2 text-white/90 [overflow-wrap:anywhere]">
            <Icon name="pin" className="mt-0.5" />
            <span>
              <span className="font-semibold">{game.turf.name}</span>, {t.areas[game.turf.area] ?? game.turf.area},{" "}
              {game.turf.address}
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <ButtonLink href={`/turfs/${game.turf.slug}`} variant="lime">
              {t.player.openTurf}
            </ButtonLink>
            <p className="flex items-center gap-2 font-medium">
              <Icon name={game.status === "APPROVED" ? "check" : "clock"} className="text-lime" />
              {game.status === "APPROVED" ? t.player.approved : t.player.waiting}
            </p>
          </div>
        </div>
        <HourRing hour={game.startHour} className="mx-auto hidden w-56 md:grid">
          <span className="font-display text-2xl font-semibold">{f.hour(game.startHour)}</span>
        </HourRing>
      </div>
    </section>
  );
}

export function PlayerOverview() {
  const { t, f } = useI18n();
  const { data, isPending, isError, error, refetch } = usePlayerStats();

  if (isPending) {
    return (
      <div aria-busy="true" aria-label={t.dashboard.statsLoading} className="flex flex-col gap-4">
        <Skeleton className="h-64" />
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCardSkeleton />
          <StatCardSkeleton />
          <StatCardSkeleton />
        </div>
      </div>
    );
  }

  if (isError) {
    return <ErrorState message={errorMessage(error, t.dashboard.statsFailed)} onRetry={() => refetch()} />;
  }

  const waiting = data.waitingForPayment > 0;

  return (
    <div className="flex flex-col gap-4">
      <NextGame game={data.nextGame} />
      <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        <StatCard label={t.player.hoursPlayed} icon="clock" value={data.hoursPlayed} hint={t.player.hoursPlayedHint} />
        <StatCard
          label={t.player.spent}
          icon="wallet"
          value={data.totalSpent}
          format={f.taka}
          hint={t.player.spentHint}
        />
        <StatCard
          label={t.player.toPay}
          icon="card"
          value={data.waitingForPayment}
          hint={waiting ? t.player.toPayHint : t.player.noHolds}
          link={waiting ? { href: "/dashboard/player/bookings", label: t.player.payNow } : undefined}
          highlight={waiting}
        />
      </dl>
    </div>
  );
}

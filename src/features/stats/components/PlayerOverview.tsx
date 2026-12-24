"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { hourRange } from "@/features/bookings/booking.options";
import { errorMessage } from "@/lib/api";
import { addDays, formatDay } from "@/lib/dates";
import { formatTaka } from "@/lib/format";
import { useToday } from "@/lib/useToday";
import type { PlayerStats } from "../stats.types";
import { usePlayerStats } from "../useStats";
import { StatCard, StatCardSkeleton } from "./StatCard";

function dayName(date: string, today: string | null) {
  const day = date.slice(0, 10);
  if (day === today) return "Today";
  if (today && day === addDays(today, 1)) return "Tomorrow";
  return formatDay(day);
}

function NextGame({ game }: { game: PlayerStats["nextGame"] }) {
  const today = useToday();

  if (!game) {
    return (
      <section aria-labelledby="next-title" className="flex flex-col items-start gap-3 rounded-3xl bg-white p-6 sm:p-8">
        <h2 id="next-title" className="text-xl font-semibold">
          No game coming up
        </h2>
        <p className="max-w-prose text-ink-soft">
          Paid bookings show up here with the day, the time and the turf. Find a free hour near you.
        </p>
        <ButtonLink href="/turfs" className="mt-2">
          Find a turf
        </ButtonLink>
      </section>
    );
  }

  return (
    <section aria-labelledby="next-title" className="flex flex-col gap-4 rounded-3xl bg-night p-6 text-white sm:p-8">
      <h2 id="next-title" className="text-sm font-semibold tracking-[0.14em] text-lime uppercase">
        Next game
      </h2>
      <div className="flex flex-col gap-2">
        <p className="text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-bold tracking-[-0.02em]">
          {dayName(game.bookingDate, today)}, {hourRange(game.startHour)}
        </p>
        <p className="text-lg text-white/80 [overflow-wrap:anywhere]">
          {game.turf.name}, {game.turf.area}. {game.turf.address}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <p className="font-semibold">
          {game.status === "APPROVED" ? "Approved by the owner" : "Paid. Waiting for the owner to approve"}
        </p>
        <Link href={`/turfs/${game.turf.slug}`} className="font-semibold text-lime underline underline-offset-4 hover:no-underline">
          Open the turf page
        </Link>
      </div>
    </section>
  );
}

export function PlayerOverview() {
  const { data, isPending, isError, error, refetch } = usePlayerStats();

  if (isPending) {
    return (
      <div aria-busy="true" aria-label="Loading your stats" className="flex flex-col gap-4">
        <Skeleton className="h-48 rounded-3xl" />
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCardSkeleton />
          <StatCardSkeleton />
          <StatCardSkeleton />
        </div>
      </div>
    );
  }

  if (isError) {
    return <ErrorState message={errorMessage(error, "We couldn't load your stats.")} onRetry={() => refetch()} />;
  }

  return (
    <div className="flex flex-col gap-4">
      <NextGame game={data.nextGame} />
      <dl className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Hours played"
          value={data.hoursPlayed}
          hint="Approved games that are already over."
        />
        <StatCard
          label="Total spent"
          value={data.totalSpent}
          format={formatTaka}
          hint="Every paid booking, including the ones still to come."
        />
        <StatCard
          label="Waiting for payment"
          value={data.waitingForPayment}
          hint={data.waitingForPayment > 0 ? "Pay within 30 minutes or the hour goes back on sale." : "No unpaid holds."}
          link={data.waitingForPayment > 0 ? { href: "/dashboard/player/bookings", label: "Pay now" } : undefined}
          highlight={data.waitingForPayment > 0}
        />
      </dl>
    </div>
  );
}

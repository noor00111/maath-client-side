"use client";

import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { errorMessage } from "@/lib/api";
import { formatDay, formatMonth } from "@/lib/dates";
import { formatHour, formatTaka, plural } from "@/lib/format";
import { useToday } from "@/lib/useToday";
import type { OwnerStats } from "../stats.types";
import { useOwnerStats } from "../useStats";
import { StatCard, StatCardSkeleton } from "./StatCard";
import { TotalsChart, type ChartBar } from "./TotalsChart";

function dayBars(days: OwnerStats["days"], today: string | null): ChartBar[] {
  return days.map((day) => ({
    key: day.date,
    label: String(Number(day.date.slice(8))),
    title: formatDay(day.date),
    value: day.bookings,
    detail: `${plural(day.bookings, "game")}, ${formatTaka(day.revenue)}`,
    current: day.date === today,
  }));
}

export function OwnerOverview() {
  const { data, isPending, isError, error, refetch } = useOwnerStats();
  const today = useToday();

  if (isPending) {
    return (
      <div aria-busy="true" aria-label="Loading your stats" className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCardSkeleton />
          <StatCardSkeleton />
          <StatCardSkeleton />
          <StatCardSkeleton />
        </div>
        <Skeleton className="h-96 rounded-3xl" />
      </div>
    );
  }

  if (isError) {
    return <ErrorState message={errorMessage(error, "We couldn't load your stats.")} onRetry={() => refetch()} />;
  }

  const month = formatMonth(data.month);

  return (
    <div className="flex flex-col gap-4">
      <dl className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard
          label={`Revenue in ${month}`}
          value={data.revenue}
          format={formatTaka}
          hint={`From ${plural(data.bookings, "paid booking")}, counted on the game day.`}
        />
        <StatCard
          label="Needs your answer"
          value={data.needsAnswer}
          hint={data.needsAnswer > 0 ? "Paid bookings waiting for approve or decline." : "You're all caught up."}
          link={data.needsAnswer > 0 ? { href: "/dashboard/owner/bookings?status=PAID", label: "Answer them" } : undefined}
          highlight={data.needsAnswer > 0}
        />
        <StatCard label="Games today" value={data.gamesToday} hint="Paid and approved hours on your turfs today." />
        <StatCard
          label="Busiest hour"
          value={data.busiestHour ? formatHour(data.busiestHour.hour) : "None yet"}
          hint={data.busiestHour ? `${plural(data.busiestHour.bookings, "game")} booked at this hour so far.` : "Shows up after your first paid booking."}
        />
      </dl>
      <TotalsChart
        title={`Bookings per day in ${month}`}
        summary={`${plural(data.bookings, "game")} worth ${formatTaka(data.revenue)}. Today is the dark bar.`}
        emptyText={`No paid bookings in ${month} yet.`}
        bars={dayBars(data.days, today)}
      />
    </div>
  );
}

"use client";

import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { OwnerRequests } from "@/features/bookings/components/OwnerRequests";
import { useI18n } from "@/i18n/LanguageProvider";
import { errorMessage } from "@/lib/api";
import { useToday } from "@/lib/useToday";
import { useOwnerStats } from "../useStats";
import { CountUp } from "./CountUp";
import { StatCard, StatCardSkeleton } from "./StatCard";
import { TotalsChart, type ChartBar } from "./TotalsChart";

export function OwnerOverview() {
  const { t, f, count } = useI18n();
  const { data, isPending, isError, error, refetch } = useOwnerStats();
  const today = useToday();

  if (isPending) {
    return (
      <div aria-busy="true" aria-label={t.dashboard.statsLoading} className="flex flex-col gap-4">
        <Skeleton className="h-96" />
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

  const month = f.month(data.month);
  const waiting = data.needsAnswer > 0;
  const bars: ChartBar[] = data.days.map((day) => ({
    key: day.date,
    label: f.num(Number(day.date.slice(8))),
    title: f.day(day.date),
    value: day.bookings,
    detail: `${count("game", day.bookings)}, ${f.taka(day.revenue)}`,
    current: day.date === today,
  }));

  return (
    <div className="flex flex-col gap-4">
      <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        <StatCard
          label={t.owner.needsAnswer}
          icon="inbox"
          value={data.needsAnswer}
          hint={waiting ? t.owner.needsAnswerHint : t.owner.caughtUp}
          link={waiting ? { href: "/dashboard/owner/bookings?status=PAID", label: t.owner.answer } : undefined}
          highlight={waiting}
        />
        <StatCard label={t.owner.gamesToday} icon="pitch" value={data.gamesToday} hint={t.owner.gamesTodayHint} />
        <StatCard
          label={t.owner.busiest}
          icon="clock"
          value={data.busiestHour ? f.hour(data.busiestHour.hour) : t.owner.noBusiest}
          hint={
            data.busiestHour ? t.owner.busiestHint(count("game", data.busiestHour.bookings)) : t.owner.noBusiestHint
          }
        />
      </dl>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <TotalsChart
          title={t.owner.revenueIn(month)}
          figure={<CountUp value={data.revenue} format={f.taka} />}
          summary={t.owner.perDayText(month, count("game", data.bookings))}
          emptyText={t.owner.noneThisMonth(month)}
          bars={bars}
        />
        <OwnerRequests />
      </div>
    </div>
  );
}

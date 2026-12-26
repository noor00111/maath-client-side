"use client";

import Link from "next/link";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import type { BookingStatus } from "@/features/bookings/booking.types";
import { LatestBookings } from "@/features/bookings/components/LatestBookings";
import { Panel } from "@/features/dashboard/Panel";
import { useI18n } from "@/i18n/LanguageProvider";
import { errorMessage } from "@/lib/api";
import type { AdminStats } from "../stats.types";
import { useAdminStats } from "../useStats";
import { StatCard, StatCardSkeleton } from "./StatCard";
import { TotalsChart, type ChartBar } from "./TotalsChart";

const statusOrder: BookingStatus[] = ["PAID", "APPROVED", "COMPLETED", "PENDING", "DECLINED", "CANCELLED", "EXPIRED"];

function BookingsByStatus({ bookings }: { bookings: AdminStats["bookings"] }) {
  const { t, f } = useI18n();
  const most = Math.max(1, ...statusOrder.map((status) => bookings.byStatus[status]));

  return (
    <Panel title={t.admin.byStatus} text={t.admin.byStatusText(f.num(bookings.total))}>
      <ul className="flex flex-1 flex-col justify-between gap-3">
        {statusOrder.map((status) => {
          const total = bookings.byStatus[status];
          return (
            <li key={status}>
              <Link
                href={`/dashboard/admin/bookings?status=${status}`}
                className="group flex flex-col gap-1.5 rounded-xl outline-offset-4"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-medium group-hover:underline group-hover:underline-offset-4">
                    {t.bookingStatus[status]}
                  </span>
                  <span className="font-semibold tabular-nums">{f.num(total)}</span>
                </span>
                <span aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-surface">
                  <span
                    className="block h-full rounded-full bg-[#7ba36b]"
                    style={{ width: `${(total / most) * 100}%` }}
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

export function AdminOverview() {
  const { t, f, count } = useI18n();
  const { data, isPending, isError, error, refetch } = useAdminStats();

  if (isPending) {
    return (
      <div aria-busy="true" aria-label={t.dashboard.statsLoading} className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCardSkeleton />
          <StatCardSkeleton />
          <StatCardSkeleton />
          <StatCardSkeleton />
        </div>
        <Skeleton className="h-96" />
      </div>
    );
  }

  if (isError) {
    return <ErrorState message={errorMessage(error, t.dashboard.statsFailed)} onRetry={() => refetch()} />;
  }

  const { users, turfs, bookings, revenue, payments } = data;
  const thisMonth = revenue.months.at(-1)?.month;
  const people = [
    count("players", users.byRole.PLAYER),
    count("owner", users.byRole.OWNER),
    count("admin", users.byRole.ADMIN),
  ];
  const bars: ChartBar[] = revenue.months.map((month) => ({
    key: month.month,
    label: f.month(month.month, "short"),
    title: `${f.month(month.month)} ${f.year(month.month)}`,
    value: month.revenue,
    detail: t.admin.from(f.taka(month.revenue), count("booking", month.bookings)),
    current: month.month === thisMonth,
  }));

  return (
    <div className="flex flex-col gap-4">
      {payments.refundsDue > 0 && (
        <div
          role="status"
          className="card flex flex-wrap items-center justify-between gap-3 border-danger/40 bg-[#fff5f3] p-5"
        >
          <p className="font-semibold text-danger">
            {t.admin.refunds(payments.refundsDue, f.num(payments.refundsDue))}
          </p>
          <Link
            href="/dashboard/admin/payments?refundDue=true"
            className="font-semibold underline underline-offset-4 hover:no-underline"
          >
            {t.admin.seeRefunds}
          </Link>
        </div>
      )}

      <dl className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard
          label={thisMonth ? t.admin.revenueIn(f.month(thisMonth)) : t.admin.byMonth}
          icon="wallet"
          value={revenue.thisMonth}
          format={f.taka}
          hint={t.admin.revenueHint}
        />
        <StatCard
          label={t.admin.bookings}
          icon="calendar"
          value={bookings.total}
          hint={t.admin.bookingsHint(f.num(bookings.byStatus.PAID))}
          link={{ href: "/dashboard/admin/bookings", label: t.booking.seeAll }}
        />
        <StatCard
          label={t.admin.users}
          icon="users"
          value={users.total}
          hint={t.admin.usersHint(people, users.blocked === 0 ? null : f.num(users.blocked))}
          link={{ href: "/dashboard/admin/users", label: t.admin.manageUsers }}
        />
        <StatCard
          label={t.admin.turfsListed}
          icon="pitch"
          value={turfs.listed}
          hint={turfs.hidden === 0 ? t.admin.noneHidden : t.admin.hidden(f.num(turfs.hidden))}
        />
      </dl>

      <TotalsChart
        title={t.admin.byMonth}
        summary={t.admin.collected(f.taka(payments.collected), count("payment", payments.count))}
        emptyText={t.admin.noRevenue}
        bars={bars}
        formatTick={f.takaShort}
        tall
      />

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <LatestBookings />
        <BookingsByStatus bookings={bookings} />
      </div>
    </div>
  );
}

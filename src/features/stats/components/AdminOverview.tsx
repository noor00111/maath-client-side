"use client";

import Link from "next/link";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { statusLabel } from "@/features/bookings/booking.options";
import type { BookingStatus } from "@/features/bookings/booking.types";
import { errorMessage } from "@/lib/api";
import { formatMonth } from "@/lib/dates";
import { formatTaka, formatTakaShort, plural } from "@/lib/format";
import type { AdminStats } from "../stats.types";
import { useAdminStats } from "../useStats";
import { StatCard, StatCardSkeleton } from "./StatCard";
import { TotalsChart, type ChartBar } from "./TotalsChart";

const statusOrder: BookingStatus[] = ["PAID", "APPROVED", "COMPLETED", "PENDING", "DECLINED", "CANCELLED", "EXPIRED"];

function monthBars(months: AdminStats["revenue"]["months"]): ChartBar[] {
  return months.map((month, index) => ({
    key: month.month,
    label: formatMonth(month.month, "short"),
    title: `${formatMonth(month.month)} ${month.month.slice(0, 4)}`,
    value: month.revenue,
    detail: `${formatTaka(month.revenue)} from ${plural(month.bookings, "booking")}`,
    current: index === months.length - 1,
  }));
}

function BookingsByStatus({ bookings }: { bookings: AdminStats["bookings"] }) {
  const most = Math.max(1, ...statusOrder.map((status) => bookings.byStatus[status]));

  return (
    <section aria-labelledby="status-title" className="flex flex-col gap-5 rounded-3xl bg-white p-6 sm:p-8">
      <div className="flex flex-col gap-1">
        <h2 id="status-title" className="text-xl font-semibold">
          Bookings by status
        </h2>
        <p className="text-ink-soft">All {bookings.total.toLocaleString("en-IN")} bookings, every turf.</p>
      </div>
      <ul className="flex flex-col gap-3">
        {statusOrder.map((status) => {
          const count = bookings.byStatus[status];
          return (
            <li key={status}>
              <Link
                href={`/dashboard/admin/bookings?status=${status}`}
                className="group flex flex-col gap-1.5 rounded-xl outline-offset-4"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold group-hover:underline group-hover:underline-offset-4">{statusLabel[status]}</span>
                  <span className="tabular-nums text-ink-soft">{count.toLocaleString("en-IN")}</span>
                </span>
                <span aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-surface">
                  <span
                    className="block h-full rounded-full bg-sage-soft"
                    style={{ width: `${(count / most) * 100}%` }}
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function AdminOverview() {
  const { data, isPending, isError, error, refetch } = useAdminStats();

  if (isPending) {
    return (
      <div aria-busy="true" aria-label="Loading the stats" className="flex flex-col gap-4">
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
    return <ErrorState message={errorMessage(error, "We couldn't load the stats.")} onRetry={() => refetch()} />;
  }

  const { users, turfs, bookings, revenue, payments } = data;
  const thisMonth = formatMonth(revenue.months.at(-1)?.month ?? "");

  return (
    <div className="flex flex-col gap-4">
      {payments.refundsDue > 0 && (
        <div role="status" className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-danger bg-white p-5">
          <p className="font-semibold text-danger">
            {payments.refundsDue} {payments.refundsDue === 1 ? "payment needs" : "payments need"} a refund. The booking was declined or
            lost after the player paid.
          </p>
          <Link href="/dashboard/admin/payments?refundDue=true" className="font-semibold underline underline-offset-4 hover:no-underline">
            See them
          </Link>
        </div>
      )}

      <dl className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard
          label="Users"
          value={users.total}
          hint={`${plural(users.byRole.PLAYER, "player")}, ${plural(users.byRole.OWNER, "owner")}, ${plural(users.byRole.ADMIN, "admin")}. ${users.blocked === 0 ? "Nobody" : users.blocked} blocked.`}
          link={{ href: "/dashboard/admin/users", label: "Manage users" }}
        />
        <StatCard label="Turfs listed" value={turfs.listed} hint={turfs.hidden === 0 ? "None hidden." : `${turfs.hidden} hidden by the owner or a block.`} />
        <StatCard
          label="Bookings"
          value={bookings.total}
          hint={`${bookings.byStatus.PAID} paid and waiting for an owner.`}
          link={{ href: "/dashboard/admin/bookings", label: "See all bookings" }}
        />
        <StatCard
          label={`Revenue in ${thisMonth}`}
          value={revenue.thisMonth}
          format={formatTaka}
          hint="Paid, approved and completed bookings, counted on the game day."
        />
      </dl>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <TotalsChart
          title="Revenue by month"
          summary={`${formatTaka(payments.collected)} collected online from ${plural(payments.count, "payment")} so far.`}
          emptyText="No paid bookings in the last 6 months yet."
          bars={monthBars(revenue.months)}
          formatTick={formatTakaShort}
          tall
        />
        <BookingsByStatus bookings={bookings} />
      </div>
    </div>
  );
}

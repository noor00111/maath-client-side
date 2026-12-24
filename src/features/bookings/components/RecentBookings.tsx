"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { errorMessage } from "@/lib/api";
import { formatDay } from "@/lib/dates";
import { hourRange } from "../booking.options";
import { useMyBookings } from "../useBookings";
import { StatusBadge } from "./StatusBadge";

export function RecentBookings() {
  const { data, isPending, isError, error, refetch } = useMyBookings(1);

  if (isPending) return <Skeleton className="h-56 rounded-3xl" />;
  if (isError) {
    return <ErrorState message={errorMessage(error, "We couldn't load your bookings.")} onRetry={() => refetch()} />;
  }

  if (data.bookings.length === 0) {
    return (
      <EmptyState
        title="No bookings yet"
        message="Find a free hour at a turf near you. Your booking and its payment status will show up here."
        action={<ButtonLink href="/turfs">Find a turf</ButtonLink>}
      />
    );
  }

  return (
    <section aria-labelledby="recent-title" className="flex flex-col gap-5 rounded-3xl bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="recent-title" className="text-xl font-semibold">
          Your latest bookings
        </h2>
        <ButtonLink href="/dashboard/player/bookings" variant="outline">
          See all bookings
        </ButtonLink>
      </div>
      <ul className="divide-y divide-line">
        {data.bookings.slice(0, 3).map((booking) => (
          <li key={booking.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
            <div className="min-w-0">
              <p className="font-semibold [overflow-wrap:anywhere]">
                <Link href={`/turfs/${booking.turf.slug}`} className="hover:underline hover:underline-offset-4">
                  {booking.turf.name}
                </Link>
              </p>
              <p className="text-ink-soft">
                {formatDay(booking.bookingDate)}, {hourRange(booking.startHour)}
              </p>
            </div>
            <StatusBadge status={booking.status} />
          </li>
        ))}
      </ul>
    </section>
  );
}

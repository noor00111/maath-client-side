"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { Pagination } from "@/components/ui/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { DashboardHeading } from "@/features/dashboard/DashboardHeading";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import { statusLabel } from "../booking.options";
import type { BookingStatus } from "../booking.types";
import { useAllBookings } from "../useBookings";
import { TurfBookingCard } from "./TurfBookingCard";

const statuses = Object.keys(statusLabel) as BookingStatus[];

function readStatus(value: string | null) {
  return value && value in statusLabel ? (value as BookingStatus) : undefined;
}

export function AllBookings() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const status = readStatus(searchParams.get("status"));
  const pageParam = Number(searchParams.get("page"));
  const page = Number.isInteger(pageParam) && pageParam > 1 ? pageParam : 1;
  const { data, isPending, isError, error, refetch, isPlaceholderData } = useAllBookings({ status, page });

  const hrefFor = (next: { status?: BookingStatus; page?: number }) => {
    const params = new URLSearchParams();
    if (next.status) params.set("status", next.status);
    if (next.page && next.page > 1) params.set("page", String(next.page));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  return (
    <div className="flex flex-col gap-8">
      <DashboardHeading
        title="All bookings"
        description="Every booking on every turf, newest game first. Owners answer them; here you can see where each one stands."
      />

      <FilterTabs
        label="Filter by status"
        tabs={[undefined, ...statuses].map((value) => ({
          label: value ? statusLabel[value] : "All",
          href: hrefFor({ status: value }),
          active: value === status,
        }))}
      />

      {isPending ? (
        <div aria-busy="true" aria-label="Loading bookings" className="flex flex-col gap-4">
          <Skeleton className="h-48 rounded-3xl" />
          <Skeleton className="h-48 rounded-3xl" />
        </div>
      ) : isError ? (
        <ErrorState message={errorMessage(error, "We couldn't load the bookings.")} onRetry={() => refetch()} />
      ) : data.bookings.length === 0 ? (
        data.meta.total > 0 ? (
          <EmptyState
            title="This page is empty"
            message={`There are only ${data.meta.totalPages} pages.`}
            action={<ButtonLink href={hrefFor({ status })}>Go to the first page</ButtonLink>}
          />
        ) : (
          <EmptyState
            title={status ? `No bookings in “${statusLabel[status]}”` : "No bookings yet"}
            message="Bookings show up here as soon as a player holds an hour."
            action={status ? <ButtonLink href={hrefFor({})}>See all bookings</ButtonLink> : undefined}
          />
        )
      ) : (
        <>
          <p aria-live="polite" className="font-semibold">
            {data.meta.total} {data.meta.total === 1 ? "booking" : "bookings"}
          </p>
          <ul className={cn("flex flex-col gap-4 transition-opacity", isPlaceholderData && "opacity-60")}>
            {data.bookings.map((booking) => (
              <TurfBookingCard key={booking.id} booking={booking} />
            ))}
          </ul>
          <Pagination page={page} totalPages={data.meta.totalPages} hrefFor={(next) => hrefFor({ status, page: next })} />
        </>
      )}
    </div>
  );
}

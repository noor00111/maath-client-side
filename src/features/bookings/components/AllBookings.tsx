"use client";

import { useSearchParams } from "next/navigation";
import { useI18n } from "@/i18n/LanguageProvider";
import { useAppPath } from "@/i18n/useAppPath";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { Pagination } from "@/components/ui/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { DashboardHeading } from "@/features/dashboard/DashboardHeading";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import type { BookingStatus } from "../booking.types";
import { bookingStatuses } from "../booking.options";
import { useAllBookings } from "../useBookings";
import { TurfBookingCard } from "./TurfBookingCard";

function readStatus(value: string | null) {
  return bookingStatuses.find((status) => status === value);
}

export function AllBookings() {
  const { t, f, count } = useI18n();
  const searchParams = useSearchParams();
  const pathname = useAppPath();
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
      <DashboardHeading title={t.allBookings.title} description={t.allBookings.text} />

      <FilterTabs
        label={t.booking.filter}
        tabs={[undefined, ...bookingStatuses].map((value) => ({
          label: value ? t.bookingStatus[value] : t.booking.all,
          href: hrefFor({ status: value }),
          active: value === status,
        }))}
      />

      {isPending ? (
        <div aria-busy="true" aria-label={t.booking.loading} className="flex flex-col gap-4">
          <Skeleton className="h-48 rounded-2xl" />
          <Skeleton className="h-48 rounded-2xl" />
        </div>
      ) : isError ? (
        <ErrorState message={errorMessage(error, t.booking.loadFailed)} onRetry={() => refetch()} />
      ) : data.bookings.length === 0 ? (
        data.meta.total > 0 ? (
          <EmptyState
            title={t.common.emptyPage}
            message={t.common.onlyPages(f.num(data.meta.totalPages))}
            action={<ButtonLink href={hrefFor({ status })}>{t.common.firstPage}</ButtonLink>}
          />
        ) : (
          <EmptyState
            title={status ? t.booking.nothingIn(t.bookingStatus[status]) : t.booking.empty}
            message={t.allBookings.emptyText}
            action={status ? <ButtonLink href={hrefFor({})}>{t.booking.seeAll}</ButtonLink> : undefined}
          />
        )
      ) : (
        <>
          <p aria-live="polite" className="font-semibold">
            {count("booking", data.meta.total)}
          </p>
          <ul className={cn("flex flex-col gap-4 transition-opacity", isPlaceholderData && "opacity-60")}>
            {data.bookings.map((booking) => (
              <TurfBookingCard key={booking.id} booking={booking} />
            ))}
          </ul>
          <Pagination
            page={page}
            totalPages={data.meta.totalPages}
            hrefFor={(next) => hrefFor({ status, page: next })}
          />
        </>
      )}
    </div>
  );
}

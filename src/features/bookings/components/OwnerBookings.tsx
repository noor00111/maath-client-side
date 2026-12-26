"use client";

import { AnimatePresence } from "motion/react";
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
import { bookingStatuses } from "../booking.options";
import type { BookingStatus } from "../booking.types";
import { useOwnerBookings } from "../useBookings";
import { OwnerActions } from "./OwnerActions";
import { TurfBookingCard } from "./TurfBookingCard";

function readStatus(value: string | null) {
  return bookingStatuses.find((status) => status === value);
}

export function OwnerBookings() {
  const { t, f, count } = useI18n();
  const searchParams = useSearchParams();
  const pathname = useAppPath();
  const status = readStatus(searchParams.get("status"));
  const pageParam = Number(searchParams.get("page"));
  const page = Number.isInteger(pageParam) && pageParam > 1 ? pageParam : 1;
  const { data, isPending, isError, error, refetch, isPlaceholderData } = useOwnerBookings({ status, page });

  const hrefFor = (next: { status?: BookingStatus; page?: number }) => {
    const params = new URLSearchParams();
    if (next.status) params.set("status", next.status);
    if (next.page && next.page > 1) params.set("page", String(next.page));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  const filters: { value: BookingStatus | undefined; label: string }[] = [
    { value: undefined, label: t.booking.all },
    { value: "PAID", label: t.ownerBookings.needsAnswer },
    { value: "APPROVED", label: t.bookingStatus.APPROVED },
    { value: "PENDING", label: t.ownerBookings.notPaid },
    { value: "COMPLETED", label: t.bookingStatus.COMPLETED },
    { value: "DECLINED", label: t.bookingStatus.DECLINED },
  ];
  const filterName = filters.find((filter) => filter.value === status)?.label ?? "";

  return (
    <div className="flex flex-col gap-8">
      <DashboardHeading title={t.ownerBookings.title} description={t.ownerBookings.text} />

      <FilterTabs
        label={t.booking.filter}
        tabs={filters.map((filter) => ({
          label: filter.label,
          href: hrefFor({ status: filter.value }),
          active: filter.value === status,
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
            title={status ? t.booking.nothingIn(filterName) : t.booking.empty}
            message={status ? t.ownerBookings.emptyStep : t.ownerBookings.emptyText}
            action={status ? <ButtonLink href={hrefFor({})}>{t.booking.seeAll}</ButtonLink> : undefined}
          />
        )
      ) : (
        <>
          <p aria-live="polite" className="font-semibold">
            {count("booking", data.meta.total)}
          </p>
          <ul className={cn("flex flex-col gap-4 transition-opacity", isPlaceholderData && "opacity-60")}>
            <AnimatePresence initial={false}>
              {data.bookings.map((booking) => (
                <TurfBookingCard key={booking.id} booking={booking}>
                  <OwnerActions booking={booking} />
                </TurfBookingCard>
              ))}
            </AnimatePresence>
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

"use client";

import { AnimatePresence } from "motion/react";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { Pagination } from "@/components/ui/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { DashboardHeading } from "@/features/dashboard/DashboardHeading";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import { slotHasEnded } from "@/lib/dates";
import { ownerStatusFilters, statusLabel } from "../booking.options";
import type { BookingStatus, OwnerAction, OwnerBooking } from "../booking.types";
import { useChangeBookingStatus, useOwnerBookings } from "../useBookings";
import { TurfBookingCard } from "./TurfBookingCard";

const done: Record<OwnerAction, string> = {
  APPROVED: "Booking approved",
  DECLINED: "Booking declined. The hour is free again.",
  COMPLETED: "Marked as completed",
};

function readStatus(value: string | null) {
  return value && value in statusLabel ? (value as BookingStatus) : undefined;
}

function Actions({ booking }: { booking: OwnerBooking }) {
  const change = useChangeBookingStatus();
  const [confirming, setConfirming] = useState(false);

  const act = (status: OwnerAction) =>
    change.mutate(
      { id: booking.id, status },
      {
        onSuccess: () => toast.success(done[status]),
        onError: (error) => {
          setConfirming(false);
          toast.error(errorMessage(error));
        },
      },
    );

  if (booking.status === "PAID") {
    if (confirming) {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <p className="mr-2">Decline this booking?</p>
          <Button variant="danger" onClick={() => act("DECLINED")} disabled={change.isPending}>
            {change.isPending ? "Declining..." : "Yes, decline"}
          </Button>
          <Button variant="ghost" onClick={() => setConfirming(false)}>
            Keep it
          </Button>
        </div>
      );
    }

    return (
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => act("APPROVED")} disabled={change.isPending}>
          {change.isPending ? "Approving..." : "Approve"}
        </Button>
        <Button variant="ghostDanger" onClick={() => setConfirming(true)}>
          Decline
        </Button>
      </div>
    );
  }

  if (booking.status === "APPROVED") {
    if (!slotHasEnded(booking.bookingDate, booking.startHour)) {
      return <p className="text-sm text-ink-soft">You can mark it completed after the game.</p>;
    }
    return (
      <Button variant="outline" onClick={() => act("COMPLETED")} disabled={change.isPending}>
        {change.isPending ? "Saving..." : "Mark completed"}
      </Button>
    );
  }

  if (booking.status === "PENDING") {
    return <p className="text-sm text-ink-soft">The player hasn&apos;t paid yet. You can answer once they do.</p>;
  }

  return null;
}

export function OwnerBookings() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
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

  const filterName = ownerStatusFilters.find((filter) => filter.value === status)?.label;

  return (
    <div className="flex flex-col gap-8">
      <DashboardHeading
        title="Booking requests"
        description="Approve paid bookings, decline the ones you can't host, and mark games completed after they're played."
      />

      <FilterTabs
        label="Filter by status"
        tabs={ownerStatusFilters.map((filter) => ({
          label: filter.label,
          href: hrefFor({ status: filter.value }),
          active: filter.value === status,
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
            title={status ? `Nothing in “${filterName}”` : "No bookings yet"}
            message={
              status
                ? "Bookings show up here when they reach this step."
                : "When players book your turfs, each booking shows up here with their contact details."
            }
            action={status ? <ButtonLink href={hrefFor({})}>See all bookings</ButtonLink> : undefined}
          />
        )
      ) : (
        <>
          <p aria-live="polite" className="font-semibold">
            {data.meta.total} {data.meta.total === 1 ? "booking" : "bookings"}
          </p>
          <ul className={cn("flex flex-col gap-4 transition-opacity", isPlaceholderData && "opacity-60")}>
            <AnimatePresence initial={false}>
              {data.bookings.map((booking) => (
                <TurfBookingCard key={booking.id} booking={booking}>
                  <Actions booking={booking} />
                </TurfBookingCard>
              ))}
            </AnimatePresence>
          </ul>
          <Pagination page={page} totalPages={data.meta.totalPages} hrefFor={(next) => hrefFor({ status, page: next })} />
        </>
      )}
    </div>
  );
}

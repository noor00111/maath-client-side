"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Pagination } from "@/components/ui/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import { formatDay, slotHasEnded } from "@/lib/dates";
import { formatTaka } from "@/lib/format";
import { hourRange, ownerStatusFilters, statusLabel } from "../booking.options";
import type { BookingStatus, OwnerAction, OwnerBooking } from "../booking.types";
import { useChangeBookingStatus, useOwnerBookings } from "../useBookings";
import { StatusBadge } from "./StatusBadge";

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
          <Button
            onClick={() => act("DECLINED")}
            disabled={change.isPending}
            className="border-danger bg-danger text-white hover:bg-danger/90"
          >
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
        <Button variant="ghost" onClick={() => setConfirming(true)} className="text-danger">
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

function BookingRow({ booking }: { booking: OwnerBooking }) {
  const team = [booking.teamName, booking.players ? `${booking.players} players` : null].filter(Boolean).join(", ");

  return (
    <li className="flex flex-col gap-4 rounded-3xl bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold">
            {formatDay(booking.bookingDate)}, {hourRange(booking.startHour)}
          </h2>
          <p className="text-ink-soft">
            <Link href={`/turfs/${booking.turf.slug}`} className="font-semibold text-ink hover:underline hover:underline-offset-4">
              {booking.turf.name}
            </Link>{" "}
            · {formatTaka(booking.amount)}
          </p>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-3">
        <div className="min-w-0">
          <dt className="text-sm text-ink-soft">Player</dt>
          <dd className="font-semibold [overflow-wrap:anywhere]">{booking.player.name}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-sm text-ink-soft">Contact</dt>
          <dd className="font-semibold [overflow-wrap:anywhere]">
            <a href={`mailto:${booking.player.email}`} className="hover:underline hover:underline-offset-4">
              {booking.player.email}
            </a>
            {booking.player.phone && <span className="block">{booking.player.phone}</span>}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-sm text-ink-soft">Team</dt>
          <dd className="font-semibold [overflow-wrap:anywhere]">{team || "Not added"}</dd>
        </div>
      </dl>

      {booking.note && <p className="text-ink-soft [overflow-wrap:anywhere]">Note: {booking.note}</p>}
      <Actions booking={booking} />
    </li>
  );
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
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-bold tracking-[-0.025em]">
          Booking requests
        </h1>
        <p className="max-w-2xl text-lg text-ink-soft">
          Approve paid bookings, decline the ones you can&apos;t host, and mark games completed after they&apos;re played.
        </p>
      </div>

      <nav aria-label="Filter by status" className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1">
        {ownerStatusFilters.map((filter) => {
          const active = filter.value === status;
          return (
            <Link
              key={filter.label}
              href={hrefFor({ status: filter.value })}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-10 shrink-0 items-center rounded-full border-2 px-4 text-sm font-semibold transition-colors",
                active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink",
              )}
            >
              {filter.label}
            </Link>
          );
        })}
      </nav>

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
            {data.bookings.map((booking) => (
              <BookingRow key={booking.id} booking={booking} />
            ))}
          </ul>
          <Pagination page={page} totalPages={data.meta.totalPages} hrefFor={(next) => hrefFor({ status, page: next })} />
        </>
      )}
    </div>
  );
}

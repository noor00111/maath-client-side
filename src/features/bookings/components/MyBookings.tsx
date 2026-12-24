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
import { TurfImage } from "@/features/turfs/components/TurfImage";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import { formatDay, formatTime } from "@/lib/dates";
import { formatTaka } from "@/lib/format";
import { hourRange } from "../booking.options";
import type { BookingStatus, PlayerBooking } from "../booking.types";
import { useCancelBooking, useMyBookings } from "../useBookings";
import { EditBookingDialog } from "./EditBookingDialog";
import { StatusBadge } from "./StatusBadge";

const statusHint: Partial<Record<BookingStatus, string>> = {
  PAID: "Paid. The owner will approve it soon.",
  APPROVED: "The owner approved it. The hour is yours.",
  COMPLETED: "You played this one.",
  DECLINED: "The owner declined this booking.",
  CANCELLED: "You cancelled this booking.",
  EXPIRED: "It wasn't paid within 30 minutes, so the hour went back on sale.",
};

function teamLine(booking: PlayerBooking) {
  const players = booking.players ? `${booking.players} players` : null;
  return [booking.teamName, players].filter(Boolean).join(", ") || "Not added";
}

function BookingCard({ booking, onEdit }: { booking: PlayerBooking; onEdit: (booking: PlayerBooking) => void }) {
  const cancel = useCancelBooking();
  const [confirming, setConfirming] = useState(false);

  const facts = [
    { label: "Day", value: formatDay(booking.bookingDate) },
    { label: "Time", value: hourRange(booking.startHour) },
    { label: "Price", value: formatTaka(booking.amount) },
    { label: "Team", value: teamLine(booking) },
  ];

  const cancelBooking = () =>
    cancel.mutate(booking.id, {
      onSuccess: () => toast.success("Booking cancelled. The hour is free again."),
      onError: (error) => {
        setConfirming(false);
        toast.error(errorMessage(error));
      },
    });

  return (
    <li className="flex flex-col gap-5 rounded-3xl bg-white p-4 sm:flex-row sm:p-5">
      <div className="relative hidden aspect-[4/3] w-36 shrink-0 self-start overflow-hidden rounded-2xl bg-surface sm:block">
        <TurfImage
          src={booking.turf.images[0]}
          alt=""
          sport={booking.turf.sports[0] ?? "football"}
          sizes="(min-width: 640px) 9rem, 100vw"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold [overflow-wrap:anywhere]">
              <Link href={`/turfs/${booking.turf.slug}`} className="hover:underline hover:underline-offset-4">
                {booking.turf.name}
              </Link>
            </h2>
            <p className="text-ink-soft">
              {booking.turf.area}, {booking.turf.address}
            </p>
          </div>
          <StatusBadge status={booking.status} />
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="min-w-0">
              <dt className="text-sm text-ink-soft">{fact.label}</dt>
              <dd className="font-semibold [overflow-wrap:anywhere]">{fact.value}</dd>
            </div>
          ))}
        </dl>

        {booking.note && <p className="text-ink-soft [overflow-wrap:anywhere]">Note: {booking.note}</p>}

        {booking.status === "PENDING" ? (
          <div className="flex flex-col gap-3 rounded-2xl bg-surface p-4 lg:flex-row lg:items-center lg:justify-between">
            <p>
              {confirming ? (
                "Cancel this booking? The hour goes back on sale."
              ) : (
                <>
                  Held until <span className="font-semibold">{booking.holdExpiresAt && formatTime(booking.holdExpiresAt)}</span>.
                  Pay before then to keep it.
                </>
              )}
            </p>
            <div className="flex flex-wrap gap-2">
              {confirming ? (
                <>
                  <Button
                    onClick={cancelBooking}
                    disabled={cancel.isPending}
                    className="border-danger bg-danger text-white hover:bg-danger/90"
                  >
                    {cancel.isPending ? "Cancelling..." : "Yes, cancel"}
                  </Button>
                  <Button variant="ghost" onClick={() => setConfirming(false)} className="hover:bg-white">
                    Keep it
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" onClick={() => onEdit(booking)}>
                    Edit details
                  </Button>
                  <Button variant="ghost" onClick={() => setConfirming(true)} className="text-danger hover:bg-white">
                    Cancel booking
                  </Button>
                </>
              )}
            </div>
          </div>
        ) : (
          statusHint[booking.status] && <p className="text-ink-soft">{statusHint[booking.status]}</p>
        )}
      </div>
    </li>
  );
}

export function MyBookings() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const pageParam = Number(searchParams.get("page"));
  const page = Number.isInteger(pageParam) && pageParam > 1 ? pageParam : 1;
  const { data, isPending, isError, error, refetch, isPlaceholderData } = useMyBookings(page);
  const [editing, setEditing] = useState<PlayerBooking | null>(null);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-bold tracking-[-0.025em]">My bookings</h1>
          <p className="text-lg text-ink-soft">Every hour you&apos;ve held, paid for or played, newest game first.</p>
        </div>
        <ButtonLink href="/turfs">Book another hour</ButtonLink>
      </div>

      {isPending ? (
        <div aria-busy="true" aria-label="Loading your bookings" className="flex flex-col gap-4">
          <Skeleton className="h-44 rounded-3xl" />
          <Skeleton className="h-44 rounded-3xl" />
        </div>
      ) : isError ? (
        <ErrorState message={errorMessage(error, "We couldn't load your bookings.")} onRetry={() => refetch()} />
      ) : data.bookings.length === 0 ? (
        data.meta.total > 0 ? (
          <EmptyState
            title="This page is empty"
            message={`You have ${data.meta.totalPages} pages of bookings.`}
            action={<ButtonLink href={pathname}>Go to the first page</ButtonLink>}
          />
        ) : (
          <EmptyState
            title="No bookings yet"
            message="Find a free hour at a turf near you. Your booking and its payment status will show up here."
            action={<ButtonLink href="/turfs">Find a turf</ButtonLink>}
          />
        )
      ) : (
        <>
          <ul className={cn("flex flex-col gap-4 transition-opacity", isPlaceholderData && "opacity-60")}>
            {data.bookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} onEdit={setEditing} />
            ))}
          </ul>
          <Pagination
            page={page}
            totalPages={data.meta.totalPages}
            hrefFor={(next) => (next <= 1 ? pathname : `${pathname}?page=${next}`)}
          />
        </>
      )}

      <EditBookingDialog booking={editing} onClose={() => setEditing(null)} />
    </div>
  );
}

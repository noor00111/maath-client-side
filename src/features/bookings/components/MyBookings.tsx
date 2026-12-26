"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useI18n } from "@/i18n/LanguageProvider";
import { useAppPath } from "@/i18n/useAppPath";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Pagination } from "@/components/ui/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { DashboardHeading } from "@/features/dashboard/DashboardHeading";
import { PayButton } from "@/features/payments/components/PayButton";
import { ReceiptLink } from "@/features/payments/components/ReceiptLink";
import { latestPayment, paidButLost } from "@/features/payments/payment.options";
import { ReviewDialog } from "@/features/reviews/components/ReviewDialog";
import { Stars } from "@/features/reviews/components/Stars";
import type { ReviewTarget } from "@/features/reviews/review.types";
import { TurfImage } from "@/features/turfs/components/TurfImage";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import type { I18n } from "@/i18n";
import type { PlayerBooking } from "../booking.types";
import { useCancelBooking, useMyBookings } from "../useBookings";
import { DateTile } from "./DateTile";
import { EditBookingDialog } from "./EditBookingDialog";
import { StatusBadge } from "./StatusBadge";

function hintFor(booking: PlayerBooking, { t, f }: Pick<I18n, "t" | "f">) {
  if (paidButLost(booking)) {
    return t.myBookings.lost(f.taka(booking.amount));
  }
  const method = latestPayment(booking)?.method;
  if (booking.status === "COMPLETED" && !booking.review) return t.myBookings.howWasIt;
  if (booking.status === "PAID" && method) return t.myBookings.paidWith(method);
  return t.myBookings.hints[booking.status];
}

type AfterBookingProps = {
  booking: PlayerBooking;
  hint?: string;
  onReview: () => void;
};

function AfterBooking({ booking, hint, onReview }: AfterBookingProps) {
  const { t } = useI18n();
  const paid = latestPayment(booking)?.status === "VALID";
  const played = booking.status === "COMPLETED";
  if (!hint && !paid && !played) return null;

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col gap-1">
        {hint && <p className="text-ink-soft">{hint}</p>}
        {booking.review && (
          <p className="flex flex-wrap items-center gap-2">
            <span className="text-ink-soft">{t.myBookings.yourReview}</span>
            <Stars rating={booking.review.rating} size="sm" />
          </p>
        )}
      </div>
      {(paid || played) && (
        <div className="flex flex-wrap gap-2">
          {played && (
            <Button variant={booking.review ? "outline" : "primary"} onClick={onReview}>
              {booking.review ? t.myBookings.editReview : t.myBookings.rate}
            </Button>
          )}
          {paid && <ReceiptLink bookingId={booking.id} />}
        </div>
      )}
    </div>
  );
}

type BookingCardProps = {
  booking: PlayerBooking;
  onEdit: (booking: PlayerBooking) => void;
  onReview: (target: ReviewTarget) => void;
};

function BookingCard({ booking, onEdit, onReview }: BookingCardProps) {
  const { t, f, count, known } = useI18n();
  const cancel = useCancelBooking();
  const [confirming, setConfirming] = useState(false);

  const hint = hintFor(booking, { t, f });
  const players = booking.players ? count("players", booking.players) : null;
  const team = [booking.teamName, players].filter(Boolean).join(", ") || t.booking.notAdded;
  const facts = [
    { label: t.booking.time, value: f.hourRange(booking.startHour) },
    { label: t.booking.price, value: f.taka(booking.amount) },
    { label: t.booking.team, value: team },
  ];

  const review = () =>
    onReview({
      bookingId: booking.id,
      turfName: booking.turf.name,
      game: `${f.day(booking.bookingDate)}, ${f.hourRange(booking.startHour)}`,
      review: booking.review,
    });

  const cancelBooking = () =>
    cancel.mutate(booking.id, {
      onSuccess: () => toast.success(t.myBookings.cancelled),
      onError: (error) => {
        setConfirming(false);
        toast.error(known(errorMessage(error)));
      },
    });

  return (
    <li className="card flex flex-col gap-5 p-4 sm:flex-row sm:p-5">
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
          <div className="flex min-w-0 items-center gap-4">
            <DateTile date={booking.bookingDate} />
            <div className="min-w-0">
              <h2 className="title-sm [overflow-wrap:anywhere]">
                <Link href={`/turfs/${booking.turf.slug}`} className="hover:underline hover:underline-offset-4">
                  {booking.turf.name}
                </Link>
              </h2>
              <p className="text-ink-soft">
                {t.areas[booking.turf.area] ?? booking.turf.area}, {booking.turf.address}
              </p>
            </div>
          </div>
          <StatusBadge status={booking.status} />
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="min-w-0">
              <dt className="text-sm text-ink-soft">{fact.label}</dt>
              <dd className="font-semibold [overflow-wrap:anywhere]">{fact.value}</dd>
            </div>
          ))}
        </dl>

        {booking.note && <p className="text-ink-soft [overflow-wrap:anywhere]">{t.booking.noteLine(booking.note)}</p>}

        {booking.status === "PENDING" ? (
          <div className="flex flex-col gap-3 rounded-xl bg-sun/15 p-4 lg:flex-row lg:items-center lg:justify-between">
            <p>
              {confirming
                ? t.myBookings.confirmCancel
                : t.myBookings.held(booking.holdExpiresAt ? f.time(booking.holdExpiresAt) : t.booking.soon)}
            </p>
            <div className="flex flex-wrap gap-2">
              {confirming ? (
                <>
                  <Button variant="danger" onClick={cancelBooking} disabled={cancel.isPending}>
                    {cancel.isPending ? t.myBookings.cancelling : t.myBookings.yesCancel}
                  </Button>
                  <Button variant="ghost" onClick={() => setConfirming(false)} className="hover:bg-white">
                    {t.common.keepIt}
                  </Button>
                </>
              ) : (
                <>
                  <PayButton bookingId={booking.id} amount={booking.amount} />
                  <Button variant="outline" onClick={() => onEdit(booking)}>
                    {t.myBookings.editDetails}
                  </Button>
                  <Button variant="ghostDanger" onClick={() => setConfirming(true)}>
                    {t.myBookings.cancelBooking}
                  </Button>
                </>
              )}
            </div>
          </div>
        ) : (
          <AfterBooking booking={booking} hint={hint} onReview={review} />
        )}
      </div>
    </li>
  );
}

export function MyBookings() {
  const { t, f } = useI18n();
  const searchParams = useSearchParams();
  const pathname = useAppPath();
  const pageParam = Number(searchParams.get("page"));
  const page = Number.isInteger(pageParam) && pageParam > 1 ? pageParam : 1;
  const { data, isPending, isError, error, refetch, isPlaceholderData } = useMyBookings(page);
  const [editing, setEditing] = useState<PlayerBooking | null>(null);
  const [reviewing, setReviewing] = useState<ReviewTarget | null>(null);

  return (
    <div className="flex flex-col gap-8">
      <DashboardHeading
        title={t.myBookings.title}
        description={t.myBookings.text}
        action={<ButtonLink href="/turfs">{t.booking.another}</ButtonLink>}
      />

      {isPending ? (
        <div aria-busy="true" aria-label={t.booking.loading} className="flex flex-col gap-4">
          <Skeleton className="h-44 rounded-2xl" />
          <Skeleton className="h-44 rounded-2xl" />
        </div>
      ) : isError ? (
        <ErrorState message={errorMessage(error, t.myBookings.loadFailed)} onRetry={() => refetch()} />
      ) : data.bookings.length === 0 ? (
        data.meta.total > 0 ? (
          <EmptyState
            title={t.common.emptyPage}
            message={t.myBookings.pages(f.num(data.meta.totalPages))}
            action={<ButtonLink href={pathname}>{t.common.firstPage}</ButtonLink>}
          />
        ) : (
          <EmptyState
            title={t.booking.empty}
            message={t.myBookings.emptyText}
            action={<ButtonLink href="/turfs">{t.common.findTurf}</ButtonLink>}
          />
        )
      ) : (
        <>
          <ul className={cn("flex flex-col gap-4 transition-opacity", isPlaceholderData && "opacity-60")}>
            {data.bookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} onEdit={setEditing} onReview={setReviewing} />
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
      <ReviewDialog target={reviewing} onClose={() => setReviewing(null)} />
    </div>
  );
}

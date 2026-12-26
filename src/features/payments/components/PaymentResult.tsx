"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { useAppPath } from "@/i18n/useAppPath";
import { ButtonLink } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import type { PlayerBooking } from "@/features/bookings/booking.types";
import { useMyBooking } from "@/features/bookings/useBookings";
import { errorMessage, errorStatus } from "@/lib/api";
import { cn } from "@/lib/cn";
import type { I18n } from "@/i18n";
import { latestPayment, paidButLost } from "../payment.options";
import { PayButton } from "./PayButton";
import { ReceiptLink } from "./ReceiptLink";

export type Outcome = "success" | "failed" | "cancelled";

const CHECK_FOR_MS = 15 * 1000;
const MY_BOOKINGS = "/dashboard/player/bookings";

type View = {
  tone: "good" | "wait" | "bad";
  title: string;
  message: string;
  actions: ReactNode;
};

function againHref(booking: PlayerBooking) {
  return `/turfs/${booking.turf.slug}?date=${booking.bookingDate.slice(0, 10)}&hour=${booking.startHour}`;
}

function myBookingsLink(label: string, variant: "outline" | "ghost" = "ghost") {
  return (
    <ButtonLink href={MY_BOOKINGS} variant={variant}>
      {label}
    </ButtonLink>
  );
}

function viewFor(booking: PlayerBooking, outcome: Outcome, checking: boolean, { t, f }: I18n): View {
  const heldUntil = booking.holdExpiresAt ? f.time(booking.holdExpiresAt) : t.booking.soon;

  switch (booking.status) {
    case "PAID":
    case "APPROVED":
    case "COMPLETED":
      return {
        tone: "good",
        title: t.result.booked,
        message: booking.status === "PAID" ? t.result.bookedPaid : t.result.bookedApproved,
        actions: (
          <>
            <ButtonLink href={MY_BOOKINGS}>{t.result.seeBookings}</ButtonLink>
            <ReceiptLink bookingId={booking.id} />
          </>
        ),
      };

    case "PENDING":
      if (checking) {
        return {
          tone: "wait",
          title: t.result.checking,
          message: t.result.checkingText,
          actions: myBookingsLink(t.result.seeBookings, "outline"),
        };
      }
      if (outcome === "success") {
        return {
          tone: "wait",
          title: t.result.unpaid.success,
          message: t.result.late(heldUntil),
          actions: myBookingsLink(t.result.seeBookings, "outline"),
        };
      }
      return {
        tone: "bad",
        title: t.result.unpaid[outcome],
        message: outcome === "cancelled" ? t.result.left(heldUntil) : t.result.failed(heldUntil),
        actions: (
          <>
            <PayButton bookingId={booking.id} amount={booking.amount} />
            {myBookingsLink(t.result.seeBookings)}
          </>
        ),
      };

    case "EXPIRED":
      if (paidButLost(booking)) {
        return {
          tone: "bad",
          title: t.result.lost,
          message: t.result.lostText(f.taka(booking.amount)),
          actions: (
            <>
              <ButtonLink href={`/turfs/${booking.turf.slug}`}>{t.result.findAnother}</ButtonLink>
              {myBookingsLink(t.result.seeBookings)}
            </>
          ),
        };
      }
      return {
        tone: "bad",
        title: t.result.expired,
        message: t.result.expiredText,
        actions: (
          <>
            <ButtonLink href={againHref(booking)}>{t.result.pickAgain}</ButtonLink>
            {myBookingsLink(t.result.seeBookings)}
          </>
        ),
      };

    default:
      return {
        tone: "bad",
        title: t.result.closed,
        message: booking.status === "CANCELLED" ? t.result.closedCancelled : t.result.closedDeclined,
        actions: (
          <>
            <ButtonLink href="/turfs">{t.common.findTurf}</ButtonLink>
            {myBookingsLink(t.result.seeBookings)}
          </>
        ),
      };
  }
}

function ResultIcon({ tone }: { tone: View["tone"] }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-14 items-center justify-center rounded-full",
        tone === "good" && "bg-pitch text-lime",
        tone === "wait" && "bg-surface",
        tone === "bad" && "bg-danger/10 text-danger",
      )}
    >
      {tone === "good" && (
        <svg viewBox="0 0 20 20" className="size-7">
          <path d="m4.5 10.5 3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.4" />
        </svg>
      )}
      {tone === "wait" && <span className="size-3 animate-ping rounded-full bg-ink" />}
      {tone === "bad" && (
        <svg viewBox="0 0 20 20" className="size-6">
          <path d="M10 4.5v7M10 14.5v1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )}
    </span>
  );
}

function Facts({ booking }: { booking: PlayerBooking }) {
  const { t, f } = useI18n();
  const payment = latestPayment(booking);
  const facts = [
    {
      label: t.result.turf,
      value: (
        <Link href={`/turfs/${booking.turf.slug}`} className="hover:underline hover:underline-offset-4">
          {booking.turf.name}
        </Link>
      ),
    },
    { label: t.booking.day, value: f.day(booking.bookingDate) },
    { label: t.booking.time, value: f.hourRange(booking.startHour) },
    { label: t.result.amount, value: f.taka(booking.amount) },
  ];
  if (payment?.status === "VALID" && payment.method) facts.push({ label: t.result.paidWith, value: payment.method });

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6">
      {facts.map((fact) => (
        <div key={fact.label} className="min-w-0">
          <dt className="text-sm text-ink-soft">{fact.label}</dt>
          <dd className="font-semibold [overflow-wrap:anywhere]">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Card({ tone, title, message, actions, children }: View & { children?: ReactNode }) {
  return (
    <section aria-live="polite" className="flex flex-col gap-6 card p-6 sm:p-8">
      <ResultIcon tone={tone} />
      <div className="flex flex-col gap-3">
        <h1 className="title-lg">{title}</h1>
        <p className="text-lg text-ink-soft">{message}</p>
      </div>
      {children}
      <div className="flex flex-wrap gap-3">{actions}</div>
    </section>
  );
}

export function PaymentResult({ outcome }: { outcome: Outcome }) {
  const i18n = useI18n();
  const { t } = i18n;
  const pathname = useAppPath();
  const searchParams = useSearchParams();
  const id = searchParams.get("booking");
  const [checking, setChecking] = useState(outcome === "success");
  const query = useMyBooking(id, checking);

  useEffect(() => {
    if (!checking) return;
    const timer = setTimeout(() => setChecking(false), CHECK_FOR_MS);
    return () => clearTimeout(timer);
  }, [checking]);

  let content: ReactNode;

  if (!id) {
    content = (
      <Card
        tone="bad"
        title={t.result.notFound}
        message={t.result.noId}
        actions={myBookingsLink(t.result.seeBookings, "outline")}
      />
    );
  } else if (query.isPending) {
    content = (
      <div aria-busy="true" aria-label={t.result.loading} className="card flex flex-col gap-6 p-6 sm:p-8">
        <Skeleton className="size-14 rounded-full" />
        <Skeleton className="h-11 w-3/4 rounded-2xl" />
        <Skeleton className="h-14 rounded-2xl" />
        <Skeleton className="h-24 rounded-2xl" />
      </div>
    );
  } else if (query.isError) {
    const status = errorStatus(query.error);
    const back = `${pathname}?${searchParams}`;

    if (status === 401) {
      content = (
        <Card
          tone="wait"
          title={t.result.logIn}
          message={t.result.logInText}
          actions={<ButtonLink href={`/login?redirect=${encodeURIComponent(back)}`}>{t.nav.logIn}</ButtonLink>}
        />
      );
    } else if (status === 403 || status === 404) {
      content = (
        <Card
          tone="bad"
          title={t.result.notFound}
          message={t.result.notYours}
          actions={myBookingsLink(t.result.seeBookings, "outline")}
        />
      );
    } else {
      content = (
        <ErrorState
          title={t.result.failedTitle}
          message={errorMessage(query.error, t.result.failedText)}
          onRetry={() => query.refetch()}
        />
      );
    }
  } else {
    const view = viewFor(query.data, outcome, checking, i18n);
    content = (
      <Card {...view}>
        <Facts booking={query.data} />
      </Card>
    );
  }

  return (
    <div className="flex-1 bg-surface">
      <div className="shell flex justify-center py-12 sm:py-20">
        <div className="w-full max-w-xl">{content}</div>
      </div>
    </div>
  );
}

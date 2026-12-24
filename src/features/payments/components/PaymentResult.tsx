"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { hourRange } from "@/features/bookings/booking.options";
import type { PlayerBooking } from "@/features/bookings/booking.types";
import { useMyBooking } from "@/features/bookings/useBookings";
import { errorMessage, errorStatus } from "@/lib/api";
import { cn } from "@/lib/cn";
import { formatDay, formatTime } from "@/lib/dates";
import { formatTaka } from "@/lib/format";
import { latestPayment, paidButLost } from "../payment.options";
import { PayButton } from "./PayButton";

export type Outcome = "success" | "failed" | "cancelled";

const CHECK_FOR_MS = 15 * 1000;
const MY_BOOKINGS = "/dashboard/player/bookings";

type View = {
  tone: "good" | "wait" | "bad";
  title: string;
  message: string;
  actions: ReactNode;
};

const unpaidTitle: Record<Outcome, string> = {
  success: "We haven't got your payment yet",
  failed: "Payment didn't go through",
  cancelled: "Payment cancelled",
};

function againHref(booking: PlayerBooking) {
  return `/turfs/${booking.turf.slug}?date=${booking.bookingDate.slice(0, 10)}&hour=${booking.startHour}`;
}

function myBookingsLink(variant: "outline" | "ghost" = "ghost") {
  return (
    <ButtonLink href={MY_BOOKINGS} variant={variant}>
      See my bookings
    </ButtonLink>
  );
}

function viewFor(booking: PlayerBooking, outcome: Outcome, checking: boolean): View {
  const heldUntil = booking.holdExpiresAt ? formatTime(booking.holdExpiresAt) : "soon";

  switch (booking.status) {
    case "PAID":
    case "APPROVED":
    case "COMPLETED":
      return {
        tone: "good",
        title: "Your hour is booked",
        message:
          booking.status === "PAID"
            ? "We got your payment. The turf owner approves the booking next, and you can follow it in My bookings."
            : "Paid, and the owner has approved it. See you on the turf.",
        actions: (
          <>
            <ButtonLink href={MY_BOOKINGS}>See my bookings</ButtonLink>
            <ButtonLink href={`/turfs/${booking.turf.slug}`} variant="ghost">
              Back to the turf
            </ButtonLink>
          </>
        ),
      };

    case "PENDING":
      if (checking) {
        return {
          tone: "wait",
          title: "Checking your payment",
          message: "SSLCommerz sent you back to us. We're confirming the payment with them, which takes a few seconds.",
          actions: myBookingsLink("outline"),
        };
      }
      if (outcome === "success") {
        return {
          tone: "wait",
          title: unpaidTitle.success,
          message: `If money left your account, it can take a minute to reach us. Check My bookings in a moment. The hour is held for you until ${heldUntil}.`,
          actions: myBookingsLink("outline"),
        };
      }
      return {
        tone: "bad",
        title: unpaidTitle[outcome],
        message:
          outcome === "cancelled"
            ? `You left the payment page, so nothing was paid. The hour is still held for you until ${heldUntil}.`
            : `The payment didn't finish. The hour is still held for you until ${heldUntil}, so you can try again.`,
        actions: (
          <>
            <PayButton bookingId={booking.id} amount={booking.amount} />
            {myBookingsLink()}
          </>
        ),
      };

    case "EXPIRED":
      if (paidButLost(booking)) {
        return {
          tone: "bad",
          title: "Paid, but the hour is gone",
          message: `Your payment reached us after the 30 minute hold ran out, and another team booked the hour in the meantime. Your ${formatTaka(booking.amount)} is on record and will be refunded.`,
          actions: (
            <>
              <ButtonLink href={`/turfs/${booking.turf.slug}`}>Find another hour</ButtonLink>
              {myBookingsLink()}
            </>
          ),
        };
      }
      return {
        tone: "bad",
        title: "The hold ran out",
        message:
          "The 30 minutes passed before the payment finished, so the hour went back on sale. If it's still free, you can hold it again.",
        actions: (
          <>
            <ButtonLink href={againHref(booking)}>Pick the hour again</ButtonLink>
            {myBookingsLink()}
          </>
        ),
      };

    default:
      return {
        tone: "bad",
        title: "This booking is closed",
        message:
          booking.status === "CANCELLED"
            ? "You cancelled this booking, so it can't be paid."
            : "The turf owner declined this booking.",
        actions: (
          <>
            <ButtonLink href="/turfs">Find a turf</ButtonLink>
            {myBookingsLink()}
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
        tone === "good" && "bg-lime",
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
  const payment = latestPayment(booking);
  const facts = [
    {
      label: "Turf",
      value: (
        <Link href={`/turfs/${booking.turf.slug}`} className="hover:underline hover:underline-offset-4">
          {booking.turf.name}
        </Link>
      ),
    },
    { label: "Day", value: formatDay(booking.bookingDate) },
    { label: "Time", value: hourRange(booking.startHour) },
    { label: "Amount", value: formatTaka(booking.amount) },
  ];
  if (payment?.status === "VALID" && payment.method) facts.push({ label: "Paid with", value: payment.method });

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
    <section aria-live="polite" className="flex flex-col gap-6 rounded-3xl border-2 border-ink bg-white p-6 sm:p-8">
      <ResultIcon tone={tone} />
      <div className="flex flex-col gap-3">
        <h1 className="font-display text-[clamp(2rem,5vw,2.75rem)] leading-[1.05] font-bold tracking-[-0.025em]">{title}</h1>
        <p className="text-lg text-ink-soft">{message}</p>
      </div>
      {children}
      <div className="flex flex-wrap gap-3">{actions}</div>
    </section>
  );
}

export function PaymentResult({ outcome }: { outcome: Outcome }) {
  const pathname = usePathname();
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
        title="We couldn't find the booking"
        message="This link doesn't say which booking it's for. Your bookings and their payments are in My bookings."
        actions={myBookingsLink("outline")}
      />
    );
  } else if (query.isPending) {
    content = (
      <div
        aria-busy="true"
        aria-label="Loading your payment"
        className="flex flex-col gap-6 rounded-3xl border-2 border-line bg-white p-6 sm:p-8"
      >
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
          title="Log in to see your payment"
          message="You were logged out while paying. Log in and we'll show you how the payment went."
          actions={<ButtonLink href={`/login?redirect=${encodeURIComponent(back)}`}>Log in</ButtonLink>}
        />
      );
    } else if (status === 403 || status === 404) {
      content = (
        <Card
          tone="bad"
          title="We couldn't find the booking"
          message="This booking isn't on your account. Your own bookings are in My bookings."
          actions={myBookingsLink("outline")}
        />
      );
    } else {
      content = (
        <ErrorState
          title="Payment status didn't load"
          message={errorMessage(query.error, "We couldn't load this booking.")}
          onRetry={() => query.refetch()}
        />
      );
    }
  } else {
    const view = viewFor(query.data, outcome, checking);
    content = (
      <Card {...view}>
        <Facts booking={query.data} />
      </Card>
    );
  }

  return (
    <div className="shell flex justify-center py-12 sm:py-20">
      <div className="w-full max-w-xl">{content}</div>
    </div>
  );
}

"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useAuth } from "@/features/auth/useAuth";
import { PayButton } from "@/features/payments/components/PayButton";
import type { TurfDetails } from "@/features/turfs/turf.types";
import { errorMessage, errorStatus } from "@/lib/api";
import { formatDay, formatTime, nextDays } from "@/lib/dates";
import { formatHour, formatTaka } from "@/lib/format";
import { useToday } from "@/lib/useToday";
import { DAYS_AHEAD, HOLD_MINUTES, hourRange } from "../booking.options";
import type { PlayerBooking } from "../booking.types";
import { toDetails, type BookingDetailsValues } from "../booking.validation";
import { useCreateBooking, useSlots } from "../useBookings";
import { BookingDetailsForm } from "./BookingDetailsForm";
import { DateStrip, HourGrid, HourGridSkeleton } from "./SlotPicker";

type Step = "pick" | "details" | "held";

function readHour(value: string | null) {
  return value && /^\d{1,2}$/.test(value) && Number(value) <= 23 ? Number(value) : null;
}

function StepHeading({ children, headingRef }: { children: ReactNode; headingRef: (node: HTMLHeadingElement | null) => void }) {
  return (
    <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-[-0.01em] outline-none">
      {children}
    </h2>
  );
}

export function BookingPanel({ turf }: { turf: TurfDetails }) {
  const today = useToday();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { user, isLoading } = useAuth();
  const create = useCreateBooking();
  const [step, setStep] = useState<Step>("pick");
  const [held, setHeld] = useState<PlayerBooking | null>(null);
  const focusNext = useRef(false);

  const dates = today ? nextDays(today, DAYS_AHEAD) : [];
  const dateParam = searchParams.get("date");
  const date = dateParam && dates.includes(dateParam) ? dateParam : (dates[0] ?? null);
  const hour = readHour(searchParams.get("hour"));
  const slots = useSlots(turf.id, date);
  const chosen = slots.data?.find((slot) => slot.hour === hour);
  const ready = chosen?.status === "free";

  const setPick = (changes: { date?: string; hour?: number | null }) => {
    const next = new URLSearchParams(searchParams.toString());
    if (changes.date) next.set("date", changes.date);
    if (changes.hour === null) next.delete("hour");
    else if (changes.hour !== undefined) next.set("hour", String(changes.hour));
    window.history.replaceState(null, "", `${pathname}?${next}`);
  };

  const goTo = (next: Step) => {
    focusNext.current = true;
    setStep(next);
  };

  const headingRef = (node: HTMLHeadingElement | null) => {
    if (node && focusNext.current) {
      focusNext.current = false;
      node.focus();
    }
  };

  const hold = async (values: BookingDetailsValues) => {
    if (!date || hour === null) return;
    try {
      const booking = await create.mutateAsync({ turfId: turf.id, date, startHour: hour, ...toDetails(values) });
      setHeld(booking);
      goTo("held");
    } catch (error) {
      if (errorStatus(error) !== 409) throw error;
      toast.error(`Someone just took ${formatHour(hour)}. Pick another hour.`);
      setPick({ hour: null });
      goTo("pick");
    }
  };

  const bookAnother = () => {
    setHeld(null);
    setPick({ hour: null });
    goTo("pick");
  };

  const loginHref = `/login?redirect=${encodeURIComponent(`${pathname}?${searchParams}`)}`;
  const canBook = user?.role === "PLAYER";

  let summary = "Pick a free hour.";
  if (ready && date && hour !== null) summary = `${formatDay(date)}, ${hourRange(hour)}`;
  else if (chosen?.status === "taken") summary = `${formatHour(chosen.hour)} is taken that day. Pick another hour.`;

  return (
    <section aria-label="Book this turf" className="overflow-hidden rounded-3xl border-2 border-ink bg-white">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 p-5 sm:p-6"
        >
          {step === "pick" && (
            <>
              <div className="flex items-baseline justify-between gap-3">
                <StepHeading headingRef={headingRef}>Pick an hour</StepHeading>
                <p className="shrink-0 text-ink-soft">
                  <span className="font-semibold text-ink">{formatTaka(turf.pricePerHour)}</span> per hour
                </p>
              </div>

              {!date ? (
                <div aria-hidden="true" className="flex flex-col gap-5">
                  <Skeleton className="h-19 rounded-2xl" />
                  <HourGridSkeleton />
                </div>
              ) : (
                <>
                  <DateStrip dates={dates} value={date} onChange={(next) => setPick({ date: next })} />
                  {slots.isPending ? (
                    <HourGridSkeleton />
                  ) : slots.isError ? (
                    <ErrorState
                      title="Hours didn't load"
                      message={errorMessage(slots.error, "We couldn't load the free hours.")}
                      onRetry={() => slots.refetch()}
                      className="p-5 sm:p-5"
                    />
                  ) : (
                    <HourGrid
                      slots={slots.data}
                      value={hour}
                      onChange={(next) => setPick({ hour: next })}
                      label={`Hours on ${formatDay(date)}`}
                      pillId={`slot-${turf.id}`}
                    />
                  )}
                </>
              )}

              <div className="flex flex-col gap-3 border-t border-line pt-5">
                <p aria-live="polite" className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className={ready ? "font-semibold" : "text-ink-soft"}>{summary}</span>
                  {ready && <span className="font-semibold">{formatTaka(turf.pricePerHour)}</span>}
                </p>
                {isLoading ? (
                  <Button size="lg" disabled>
                    Continue
                  </Button>
                ) : !user ? (
                  <ButtonLink href={loginHref} size="lg">
                    Log in to book
                  </ButtonLink>
                ) : canBook ? (
                  <Button size="lg" disabled={!ready} onClick={() => goTo("details")}>
                    Continue
                  </Button>
                ) : (
                  <p className="rounded-2xl bg-surface px-4 py-3 text-sm text-ink-soft">
                    Only player accounts can book. You&apos;re signed in as {user.role === "ADMIN" ? "an admin" : "a turf owner"}.
                  </p>
                )}
              </div>
            </>
          )}

          {step === "details" && date && hour !== null && (
            <>
              <button
                type="button"
                onClick={() => goTo("pick")}
                className="inline-flex items-center gap-2 self-start font-semibold text-ink-soft hover:text-ink"
              >
                <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4">
                  <path d="M12.5 5 7.5 10l5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
                Change hour
              </button>
              <div className="flex flex-col gap-1">
                <StepHeading headingRef={headingRef}>Your game</StepHeading>
                <p className="text-ink-soft">
                  {formatDay(date)}, {hourRange(hour)} at {turf.name}.{" "}
                  <span className="font-semibold text-ink">{formatTaka(turf.pricePerHour)}</span>
                </p>
              </div>
              <BookingDetailsForm submitLabel="Hold this hour" pendingLabel="Holding..." onSubmit={hold} />
              <p className="text-sm text-ink-soft">
                We keep the hour for you for {HOLD_MINUTES} minutes while you pay. Nobody else can book it in that time.
              </p>
            </>
          )}

          {step === "held" && held && (
            <>
              <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full bg-lime">
                <svg viewBox="0 0 20 20" className="size-6">
                  <path d="m4.5 10.5 3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.4" />
                </svg>
              </span>
              <div className="flex flex-col gap-2">
                <StepHeading headingRef={headingRef}>
                  Held until {held.holdExpiresAt ? formatTime(held.holdExpiresAt) : "soon"}
                </StepHeading>
                <p className="text-ink-soft">
                  {turf.name}, {formatDay(held.bookingDate)}, {hourRange(held.startHour)}.
                </p>
                <p className="text-ink-soft">
                  Pay before then to keep it. You&apos;ll pay on SSLCommerz with a card, bKash or Nagad, then come back here.
                </p>
              </div>
              <PayButton bookingId={held.id} amount={held.amount} size="lg" />
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <Link
                  href="/dashboard/player/bookings"
                  className="font-semibold text-ink-soft underline-offset-4 hover:text-ink hover:underline"
                >
                  Pay later from My bookings
                </Link>
                <button
                  type="button"
                  onClick={bookAnother}
                  className="font-semibold text-ink-soft underline-offset-4 hover:text-ink hover:underline"
                >
                  Book another hour
                </button>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

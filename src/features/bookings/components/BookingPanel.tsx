"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { useI18n } from "@/i18n/LanguageProvider";
import { useAppPath } from "@/i18n/useAppPath";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useAuth } from "@/features/auth/useAuth";
import { PayButton } from "@/features/payments/components/PayButton";
import type { TurfDetails } from "@/features/turfs/turf.types";
import { errorMessage, errorStatus } from "@/lib/api";
import { nextDays } from "@/lib/dates";
import { useToday } from "@/lib/useToday";
import { DAYS_AHEAD, HOLD_MINUTES } from "../booking.options";
import type { PlayerBooking } from "../booking.types";
import { toDetails, type BookingDetailsValues } from "../booking.validation";
import { useCreateBooking, useSlots } from "../useBookings";
import { BookingDetailsForm } from "./BookingDetailsForm";
import { DateStrip, HourGrid, HourGridSkeleton } from "./SlotPicker";

type Step = "pick" | "details" | "held";

function readHour(value: string | null) {
  return value && /^\d{1,2}$/.test(value) && Number(value) <= 23 ? Number(value) : null;
}

function StepHeading({
  children,
  headingRef,
}: {
  children: ReactNode;
  headingRef: (node: HTMLHeadingElement | null) => void;
}) {
  return (
    <h2 ref={headingRef} tabIndex={-1} className="title-sm outline-none">
      {children}
    </h2>
  );
}

export function BookingPanel({ turf }: { turf: TurfDetails }) {
  const { t, f } = useI18n();
  const today = useToday();
  const pathname = useAppPath();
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
      toast.error(t.booking.justTaken(f.hour(hour)));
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

  let summary = t.booking.pickFree;
  if (ready && date && hour !== null) summary = `${f.day(date)}, ${f.hourRange(hour)}`;
  else if (chosen?.status === "taken") summary = t.booking.hourTaken(f.hour(chosen.hour));

  return (
    <section aria-label={t.booking.panel} className="card overflow-hidden border-t-4 border-t-pitch">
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
                <StepHeading headingRef={headingRef}>{t.booking.pickHour}</StepHeading>
                <p className="shrink-0 text-ink-soft">
                  <span className="font-semibold text-ink">{f.taka(turf.pricePerHour)}</span> {t.booking.perHour}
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
                      title={t.booking.hoursFailed}
                      message={errorMessage(slots.error, t.booking.hoursFailedText)}
                      onRetry={() => slots.refetch()}
                      className="p-5 sm:p-5"
                    />
                  ) : (
                    <HourGrid
                      slots={slots.data}
                      value={hour}
                      onChange={(next) => setPick({ hour: next })}
                      label={t.booking.hoursOn(f.day(date))}
                      pillId={`slot-${turf.id}`}
                    />
                  )}
                </>
              )}

              <div className="flex flex-col gap-3 border-t border-line pt-5">
                <p aria-live="polite" className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className={ready ? "font-semibold" : "text-ink-soft"}>{summary}</span>
                  {ready && <span className="font-semibold">{f.taka(turf.pricePerHour)}</span>}
                </p>
                {isLoading ? (
                  <Button size="lg" disabled>
                    {t.booking.continue}
                  </Button>
                ) : !user ? (
                  <ButtonLink href={loginHref} size="lg">
                    {t.booking.logInToBook}
                  </ButtonLink>
                ) : canBook ? (
                  <Button size="lg" disabled={!ready} onClick={() => goTo("details")}>
                    {t.booking.continue}
                  </Button>
                ) : (
                  <p className="rounded-2xl bg-surface px-4 py-3 text-sm text-ink-soft">
                    {t.booking.playersOnly(user.role)}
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
                {t.booking.changeHour}
              </button>
              <div className="flex flex-col gap-1">
                <StepHeading headingRef={headingRef}>{t.booking.yourGame}</StepHeading>
                <p className="text-ink-soft">
                  {t.booking.gameAt(`${f.day(date)}, ${f.hourRange(hour)}`, turf.name)}{" "}
                  <span className="font-semibold text-ink">{f.taka(turf.pricePerHour)}</span>
                </p>
              </div>
              <BookingDetailsForm submitLabel={t.booking.hold} pendingLabel={t.booking.holding} onSubmit={hold} />
              <p className="text-sm text-ink-soft">{t.booking.holdText(f.num(HOLD_MINUTES))}</p>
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
                  {t.booking.heldUntil(held.holdExpiresAt ? f.time(held.holdExpiresAt) : t.booking.soon)}
                </StepHeading>
                <p className="text-ink-soft">
                  {turf.name}, {f.day(held.bookingDate)}, {f.hourRange(held.startHour)}
                </p>
                <p className="text-ink-soft">{t.booking.payBefore}</p>
              </div>
              <PayButton bookingId={held.id} amount={held.amount} size="lg" />
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <Link
                  href="/dashboard/player/bookings"
                  className="font-semibold text-ink-soft underline-offset-4 hover:text-ink hover:underline"
                >
                  {t.booking.payLater}
                </Link>
                <button
                  type="button"
                  onClick={bookAnother}
                  className="font-semibold text-ink-soft underline-offset-4 hover:text-ink hover:underline"
                >
                  {t.booking.another}
                </button>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

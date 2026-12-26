"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { useI18n } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import type { PlayerBooking } from "../booking.types";
import { toDetails, toValues } from "../booking.validation";
import { useUpdateBooking } from "../useBookings";
import { BookingDetailsForm } from "./BookingDetailsForm";

type EditBookingDialogProps = {
  booking: PlayerBooking | null;
  onClose: () => void;
};

export function EditBookingDialog({ booking, onClose }: EditBookingDialogProps) {
  const { t, f } = useI18n();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const update = useUpdateBooking();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (booking && !dialog.open) dialog.showModal();
    if (!booking && dialog.open) dialog.close();
  }, [booking]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="edit-booking-title"
      className="card m-auto w-[min(32rem,calc(100vw-2rem))] p-0 text-ink backdrop:bg-night/60"
    >
      {booking && (
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div className="flex flex-col gap-1">
            <h2 id="edit-booking-title" className="title-sm [overflow-wrap:anywhere]">
              {t.booking.edit}
            </h2>
            <p className="text-ink-soft">
              {booking.turf.name}, {f.day(booking.bookingDate)}, {f.hourRange(booking.startHour)}
            </p>
          </div>
          <BookingDetailsForm
            key={booking.id}
            defaultValues={toValues(booking)}
            submitLabel={t.common.saveChanges}
            pendingLabel={t.common.saving}
            onSubmit={async (values) => {
              await update.mutateAsync({ id: booking.id, details: toDetails(values) });
              toast.success(t.booking.updated);
              onClose();
            }}
          >
            <Button variant="ghost" size="lg" onClick={onClose}>
              {t.common.close}
            </Button>
          </BookingDetailsForm>
        </div>
      )}
    </dialog>
  );
}

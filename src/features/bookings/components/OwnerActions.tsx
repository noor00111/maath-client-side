"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/i18n/LanguageProvider";
import { errorMessage } from "@/lib/api";
import { slotHasEnded } from "@/lib/dates";
import type { OwnerAction, OwnerBooking } from "../booking.types";
import { useChangeBookingStatus } from "../useBookings";

export function OwnerActions({ booking }: { booking: OwnerBooking }) {
  const { t, known } = useI18n();
  const text = t.ownerBookings;
  const change = useChangeBookingStatus();
  const [confirming, setConfirming] = useState(false);

  const act = (status: OwnerAction) =>
    change.mutate(
      { id: booking.id, status },
      {
        onSuccess: () => toast.success(text.done[status]),
        onError: (error) => {
          setConfirming(false);
          toast.error(known(errorMessage(error)));
        },
      },
    );

  if (booking.status === "PAID") {
    if (confirming) {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <p className="mr-2">{text.confirmDecline}</p>
          <Button variant="danger" onClick={() => act("DECLINED")} disabled={change.isPending}>
            {change.isPending ? text.declining : text.yesDecline}
          </Button>
          <Button variant="ghost" onClick={() => setConfirming(false)}>
            {t.common.keepIt}
          </Button>
        </div>
      );
    }

    return (
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => act("APPROVED")} disabled={change.isPending}>
          {change.isPending ? text.approving : text.approve}
        </Button>
        <Button variant="ghostDanger" onClick={() => setConfirming(true)} disabled={change.isPending}>
          {text.decline}
        </Button>
      </div>
    );
  }

  if (booking.status === "APPROVED") {
    if (!slotHasEnded(booking.bookingDate, booking.startHour)) {
      return <p className="text-sm text-ink-soft">{text.afterGame}</p>;
    }
    return (
      <Button variant="outline" className="self-start" onClick={() => act("COMPLETED")} disabled={change.isPending}>
        {change.isPending ? t.common.saving : text.markCompleted}
      </Button>
    );
  }

  if (booking.status === "PENDING") {
    return <p className="text-sm text-ink-soft">{text.waitingForPlayer}</p>;
  }

  return null;
}

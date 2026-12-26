"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import type { Booking } from "../booking.types";
import { DateTile } from "./DateTile";
import { StatusBadge } from "./StatusBadge";

export type BookingRow = Booking & { turf: { name: string; slug: string }; player?: { name: string } };

type BookingRowsProps<T extends BookingRow> = {
  bookings: T[];
  actions?: (booking: T) => ReactNode;
};

export function BookingRows<T extends BookingRow>({ bookings, actions }: BookingRowsProps<T>) {
  const { f } = useI18n();

  return (
    <ul className="divide-y divide-line">
      {bookings.map((booking) => (
        <li key={booking.id} className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0">
          <div className="flex items-center gap-4">
            <DateTile date={booking.bookingDate} />
            <div className="min-w-0 flex-1">
              <p className="font-semibold [overflow-wrap:anywhere]">
                <Link href={`/turfs/${booking.turf.slug}`} className="hover:underline hover:underline-offset-4">
                  {booking.turf.name}
                </Link>
              </p>
              <p className="text-ink-soft">
                {f.hourRange(booking.startHour)} · {f.taka(booking.amount)}
              </p>
              {booking.player && <p className="truncate text-sm text-ink-soft">{booking.player.name}</p>}
              <div className="mt-2 sm:hidden">{!actions && <StatusBadge status={booking.status} />}</div>
            </div>
            {!actions && (
              <div className="hidden sm:block">
                <StatusBadge status={booking.status} />
              </div>
            )}
          </div>
          {actions?.(booking)}
        </li>
      ))}
    </ul>
  );
}

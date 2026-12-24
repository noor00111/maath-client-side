"use client";

import { motion, useIsPresent } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";
import { formatDay } from "@/lib/dates";
import { formatTaka } from "@/lib/format";
import { hourRange } from "../booking.options";
import type { OwnerBooking } from "../booking.types";
import { StatusBadge } from "./StatusBadge";
import { rowMotion } from "@/lib/rowMotion";

function paymentLine(booking: OwnerBooking) {
  const payment = booking.payments[0];
  if (payment?.status === "VALID") return payment.method ? `Paid with ${payment.method}` : "Paid online";
  if (booking.status === "PENDING") return "Not paid yet";
  return null;
}

export function TurfBookingCard({ booking, children }: { booking: OwnerBooking; children?: ReactNode }) {
  const team = [booking.teamName, booking.players ? `${booking.players} players` : null].filter(Boolean).join(", ");
  const paid = paymentLine(booking);
  const isPresent = useIsPresent();

  return (
    <motion.li {...rowMotion} inert={!isPresent} className="flex flex-col gap-4 rounded-3xl bg-white p-5 sm:p-6">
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
            {paid && ` · ${paid}`}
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
      {children}
    </motion.li>
  );
}

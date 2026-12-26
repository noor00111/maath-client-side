"use client";

import { motion, useIsPresent } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { rowMotion } from "@/lib/rowMotion";
import type { OwnerBooking } from "../booking.types";
import { DateTile } from "./DateTile";
import { StatusBadge } from "./StatusBadge";

export function TurfBookingCard({ booking, children }: { booking: OwnerBooking; children?: ReactNode }) {
  const { t, f, count } = useI18n();
  const isPresent = useIsPresent();
  const payment = booking.payments[0];
  const players = booking.players ? count("players", booking.players) : null;
  const team = [booking.teamName, players].filter(Boolean).join(", ");

  let paid = booking.status === "PENDING" ? t.booking.notPaid : null;
  if (payment?.status === "VALID") paid = payment.method ? t.booking.paidWith(payment.method) : t.booking.paidOnline;

  return (
    <motion.li {...rowMotion} inert={!isPresent} className="card flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-4">
          <DateTile date={booking.bookingDate} />
          <div className="min-w-0">
            <h2 className="title-sm">{f.hourRange(booking.startHour)}</h2>
            <p className="text-ink-soft [overflow-wrap:anywhere]">
              <Link
                href={`/turfs/${booking.turf.slug}`}
                className="font-semibold text-ink hover:underline hover:underline-offset-4"
              >
                {booking.turf.name}
              </Link>{" "}
              · {f.taka(booking.amount)}
              {paid && ` · ${paid}`}
            </p>
          </div>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-3">
        <div className="min-w-0">
          <dt className="text-sm text-ink-soft">{t.booking.player}</dt>
          <dd className="font-semibold [overflow-wrap:anywhere]">{booking.player.name}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-sm text-ink-soft">{t.booking.contact}</dt>
          <dd className="font-semibold [overflow-wrap:anywhere]">
            <a href={`mailto:${booking.player.email}`} className="hover:underline hover:underline-offset-4">
              {booking.player.email}
            </a>
            {booking.player.phone && <span className="block">{booking.player.phone}</span>}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-sm text-ink-soft">{t.booking.team}</dt>
          <dd className="font-semibold [overflow-wrap:anywhere]">{team || t.booking.notAdded}</dd>
        </div>
      </dl>

      {booking.note && <p className="text-ink-soft [overflow-wrap:anywhere]">{t.booking.noteLine(booking.note)}</p>}
      {children}
    </motion.li>
  );
}

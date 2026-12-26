import type { BookingStatus } from "./booking.types";

export const DAYS_AHEAD = 14;
export const HOLD_MINUTES = 30;

export const bookingStatuses: BookingStatus[] = [
  "PENDING",
  "PAID",
  "APPROVED",
  "COMPLETED",
  "DECLINED",
  "CANCELLED",
  "EXPIRED",
];

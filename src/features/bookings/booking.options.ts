import { closingLabel } from "@/features/turfs/turf.options";
import { formatHour } from "@/lib/format";
import type { BookingStatus } from "./booking.types";

export const DAYS_AHEAD = 14;
export const HOLD_MINUTES = 30;

export const statusLabel: Record<BookingStatus, string> = {
  PENDING: "Waiting for payment",
  PAID: "Paid",
  APPROVED: "Approved",
  COMPLETED: "Completed",
  DECLINED: "Declined",
  CANCELLED: "Cancelled",
  EXPIRED: "Hold expired",
};

export const ownerStatusFilters: { value: BookingStatus | undefined; label: string }[] = [
  { value: undefined, label: "All" },
  { value: "PAID", label: "Needs your answer" },
  { value: "APPROVED", label: "Approved" },
  { value: "PENDING", label: "Not paid yet" },
  { value: "COMPLETED", label: "Completed" },
  { value: "DECLINED", label: "Declined" },
];

export function hourRange(hour: number) {
  return `${formatHour(hour)} to ${closingLabel(hour + 1)}`;
}

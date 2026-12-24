import { cn } from "@/lib/cn";
import { statusLabel } from "../booking.options";
import type { BookingStatus } from "../booking.types";

const tones: Record<BookingStatus, { pill: string; dot: string }> = {
  PENDING: { pill: "bg-lime text-ink", dot: "bg-ink" },
  PAID: { pill: "bg-sage-soft/45 text-ink", dot: "bg-ink" },
  APPROVED: { pill: "bg-ink text-white", dot: "bg-lime" },
  COMPLETED: { pill: "bg-surface text-ink", dot: "bg-sage" },
  DECLINED: { pill: "bg-danger/10 text-danger", dot: "bg-danger" },
  CANCELLED: { pill: "bg-surface text-ink-soft", dot: "bg-ink-soft/50" },
  EXPIRED: { pill: "bg-surface text-ink-soft", dot: "bg-ink-soft/50" },
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  const tone = tones[status];

  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold", tone.pill)}>
      <span aria-hidden="true" className={cn("size-2 rounded-full", tone.dot)} />
      {statusLabel[status]}
    </span>
  );
}

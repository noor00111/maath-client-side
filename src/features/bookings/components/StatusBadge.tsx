import { useI18n } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";
import type { BookingStatus } from "../booking.types";

const tones: Record<BookingStatus, { pill: string; dot: string }> = {
  PENDING: { pill: "bg-sun/25 text-ink", dot: "bg-sun" },
  PAID: { pill: "bg-lime text-ink", dot: "bg-ink" },
  APPROVED: { pill: "bg-pitch text-white", dot: "bg-lime" },
  COMPLETED: { pill: "bg-mint text-ink", dot: "bg-pitch" },
  DECLINED: { pill: "bg-danger/10 text-danger", dot: "bg-danger" },
  CANCELLED: { pill: "bg-surface text-ink-soft", dot: "bg-ink-soft/50" },
  EXPIRED: { pill: "bg-surface text-ink-soft", dot: "bg-ink-soft/50" },
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  const { t } = useI18n();
  const tone = tones[status];

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold",
        tone.pill,
      )}
    >
      <span aria-hidden="true" className={cn("size-2 rounded-full", tone.dot)} />
      {t.bookingStatus[status]}
    </span>
  );
}

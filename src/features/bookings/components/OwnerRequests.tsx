"use client";

import { ErrorState } from "@/components/ui/ErrorState";
import { Icon } from "@/components/ui/Icon";
import { Skeleton } from "@/components/ui/Skeleton";
import { Panel } from "@/features/dashboard/Panel";
import { PanelLink } from "@/features/dashboard/PanelLink";
import { useI18n } from "@/i18n/LanguageProvider";
import { errorMessage } from "@/lib/api";
import { useOwnerBookings } from "../useBookings";
import { BookingRows } from "./BookingRows";
import { OwnerActions } from "./OwnerActions";

export function OwnerRequests() {
  const { t } = useI18n();
  const { data, isPending, isError, error, refetch } = useOwnerBookings({ status: "PAID", page: 1 });

  if (isPending) return <Skeleton className="h-72" />;
  if (isError) return <ErrorState message={errorMessage(error, t.booking.loadFailed)} onRetry={() => refetch()} />;

  return (
    <Panel
      title={t.owner.needsAnswer}
      action={<PanelLink href="/dashboard/owner/bookings">{t.booking.seeAll}</PanelLink>}
    >
      {data.bookings.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-xl bg-surface p-8 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-mint text-pitch">
            <Icon name="check" className="size-6" />
          </span>
          <p className="font-semibold">{t.owner.requestsEmpty}</p>
          <p className="text-ink-soft">{t.owner.requestsEmptyText}</p>
        </div>
      ) : (
        <BookingRows bookings={data.bookings.slice(0, 3)} actions={(booking) => <OwnerActions booking={booking} />} />
      )}
    </Panel>
  );
}

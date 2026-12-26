"use client";

import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { Panel } from "@/features/dashboard/Panel";
import { PanelLink } from "@/features/dashboard/PanelLink";
import { useI18n } from "@/i18n/LanguageProvider";
import { errorMessage } from "@/lib/api";
import { useAllBookings } from "../useBookings";
import { BookingRows } from "./BookingRows";

export function LatestBookings() {
  const { t } = useI18n();
  const { data, isPending, isError, error, refetch } = useAllBookings({ page: 1 });

  if (isPending) return <Skeleton className="h-72" />;
  if (isError) return <ErrorState message={errorMessage(error, t.booking.loadFailed)} onRetry={() => refetch()} />;

  return (
    <Panel title={t.admin.latest} action={<PanelLink href="/dashboard/admin/bookings">{t.booking.seeAll}</PanelLink>}>
      {data.bookings.length === 0 ? (
        <p className="text-ink-soft">{t.allBookings.emptyText}</p>
      ) : (
        <BookingRows bookings={data.bookings.slice(0, 5)} />
      )}
    </Panel>
  );
}

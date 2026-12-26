"use client";

import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { Panel } from "@/features/dashboard/Panel";
import { PanelLink } from "@/features/dashboard/PanelLink";
import { useI18n } from "@/i18n/LanguageProvider";
import { errorMessage } from "@/lib/api";
import { useMyBookings } from "../useBookings";
import { BookingRows } from "./BookingRows";

export function RecentBookings() {
  const { t } = useI18n();
  const { data, isPending, isError, error, refetch } = useMyBookings(1);

  if (isPending) return <Skeleton className="h-72" />;
  if (isError) {
    return <ErrorState message={errorMessage(error, t.myBookings.loadFailed)} onRetry={() => refetch()} />;
  }

  if (data.bookings.length === 0) {
    return (
      <EmptyState
        title={t.booking.empty}
        message={t.myBookings.emptyText}
        action={<ButtonLink href="/turfs">{t.common.findTurf}</ButtonLink>}
      />
    );
  }

  return (
    <Panel
      title={t.myBookings.latest}
      action={<PanelLink href="/dashboard/player/bookings">{t.booking.seeAll}</PanelLink>}
    >
      <BookingRows bookings={data.bookings.slice(0, 4)} />
    </Panel>
  );
}

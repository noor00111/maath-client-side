import { ButtonLink } from "@/components/ui/Button";
import { AccountCard } from "@/features/dashboard/AccountCard";
import { DashboardHello } from "@/features/dashboard/DashboardHello";
import { RecentBookings } from "@/features/bookings/components/RecentBookings";
import { PlayerOverview } from "@/features/stats/components/PlayerOverview";
import { getI18n } from "@/i18n/server";

export default async function PlayerDashboardPage() {
  const { t } = await getI18n();

  return (
    <div className="flex flex-col gap-6">
      <DashboardHello role="PLAYER" action={<ButtonLink href="/turfs">{t.common.findTurf}</ButtonLink>} />
      <div className="flex flex-col gap-4">
        <PlayerOverview />
        <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <RecentBookings />
          <AccountCard />
        </div>
      </div>
    </div>
  );
}

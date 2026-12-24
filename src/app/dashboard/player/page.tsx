import { AccountCard } from "@/features/dashboard/AccountCard";
import { DashboardHello } from "@/features/dashboard/DashboardHello";
import { RecentBookings } from "@/features/bookings/components/RecentBookings";
import { PlayerOverview } from "@/features/stats/components/PlayerOverview";

export default function PlayerDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <DashboardHello>Your next game, your bookings and what you&apos;ve spent.</DashboardHello>
      <PlayerOverview />
      <RecentBookings />
      <AccountCard />
    </div>
  );
}

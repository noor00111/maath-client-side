import { AccountCard } from "@/features/dashboard/AccountCard";
import { DashboardHello } from "@/features/dashboard/DashboardHello";
import { RecentBookings } from "@/features/bookings/components/RecentBookings";

export default function PlayerDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <DashboardHello>Your bookings and payments live here.</DashboardHello>
      <RecentBookings />
      <AccountCard />
    </div>
  );
}

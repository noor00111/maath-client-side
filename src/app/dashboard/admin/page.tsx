import { AccountCard } from "@/features/dashboard/AccountCard";
import { DashboardHello } from "@/features/dashboard/DashboardHello";
import { AdminOverview } from "@/features/stats/components/AdminOverview";

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <DashboardHello>Users, turfs, bookings and payments across Maath.</DashboardHello>
      <AdminOverview />
      <AccountCard />
    </div>
  );
}

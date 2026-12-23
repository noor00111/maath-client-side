import { EmptyState } from "@/components/ui/EmptyState";
import { AccountCard } from "@/features/dashboard/AccountCard";
import { DashboardHello } from "@/features/dashboard/DashboardHello";

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <DashboardHello>Users, turfs, bookings and payments across Maath.</DashboardHello>
      <EmptyState
        title="Nothing to show yet"
        message="Stats appear here once turfs are listed and bookings come in."
      />
      <AccountCard />
    </div>
  );
}

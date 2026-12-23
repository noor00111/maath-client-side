import { EmptyState } from "@/components/ui/EmptyState";
import { AccountCard } from "@/features/dashboard/AccountCard";
import { DashboardHello } from "@/features/dashboard/DashboardHello";

export default function OwnerDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <DashboardHello>Your turfs, booking requests and revenue live here.</DashboardHello>
      <EmptyState
        title="No turfs yet"
        message="Once you list a turf, its booking requests and revenue will show up here."
      />
      <AccountCard />
    </div>
  );
}

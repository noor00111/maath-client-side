import { AccountCard } from "@/features/dashboard/AccountCard";
import { DashboardHello } from "@/features/dashboard/DashboardHello";
import { OwnerTurfSummary } from "@/features/dashboard/OwnerTurfSummary";
import { OwnerOverview } from "@/features/stats/components/OwnerOverview";

export default function OwnerDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <DashboardHello>Revenue, booking requests and your turfs.</DashboardHello>
      <OwnerOverview />
      <OwnerTurfSummary />
      <AccountCard />
    </div>
  );
}

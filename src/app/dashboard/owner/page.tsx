import { AccountCard } from "@/features/dashboard/AccountCard";
import { DashboardHello } from "@/features/dashboard/DashboardHello";
import { OwnerTurfSummary } from "@/features/dashboard/OwnerTurfSummary";

export default function OwnerDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <DashboardHello>Your turfs, booking requests and revenue live here.</DashboardHello>
      <OwnerTurfSummary />
      <AccountCard />
    </div>
  );
}

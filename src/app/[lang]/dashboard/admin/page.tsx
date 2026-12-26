import { AccountCard } from "@/features/dashboard/AccountCard";
import { DashboardHello } from "@/features/dashboard/DashboardHello";
import { AdminOverview } from "@/features/stats/components/AdminOverview";

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <DashboardHello role="ADMIN" />
      <AdminOverview />
      <AccountCard wide />
    </div>
  );
}

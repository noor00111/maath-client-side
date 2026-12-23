import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { AccountCard } from "@/features/dashboard/AccountCard";
import { DashboardHello } from "@/features/dashboard/DashboardHello";

export default function PlayerDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <DashboardHello>Your bookings and payments live here.</DashboardHello>
      <EmptyState
        title="No bookings yet"
        message="Find a free hour at a turf near you. Your booking and its payment status will show up here."
        action={<ButtonLink href="/turfs">Find a turf</ButtonLink>}
      />
      <AccountCard />
    </div>
  );
}

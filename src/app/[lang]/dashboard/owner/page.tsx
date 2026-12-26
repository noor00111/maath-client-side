import { ButtonLink } from "@/components/ui/Button";
import { AccountCard } from "@/features/dashboard/AccountCard";
import { DashboardHello } from "@/features/dashboard/DashboardHello";
import { OwnerTurfSummary } from "@/features/dashboard/OwnerTurfSummary";
import { OwnerOverview } from "@/features/stats/components/OwnerOverview";
import { getI18n } from "@/i18n/server";

export default async function OwnerDashboardPage() {
  const { t } = await getI18n();

  return (
    <div className="flex flex-col gap-6">
      <DashboardHello
        role="OWNER"
        action={<ButtonLink href="/dashboard/owner/turfs/new">{t.myTurfs.add}</ButtonLink>}
      />
      <div className="flex flex-col gap-4">
        <OwnerOverview />
        <OwnerTurfSummary />
        <AccountCard wide />
      </div>
    </div>
  );
}

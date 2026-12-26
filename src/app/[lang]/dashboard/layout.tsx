import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { getI18n } from "@/i18n/server";
import { DashboardFallback, DashboardShell } from "@/features/dashboard/DashboardShell";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.page(t.meta.dashboard) };
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}

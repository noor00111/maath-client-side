import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { DashboardFallback, DashboardShell } from "@/features/dashboard/DashboardShell";

export const metadata: Metadata = {
  title: "Dashboard | Maath",
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}

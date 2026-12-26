"use client";

import { Avatar } from "@/components/ui/Avatar";
import { useAuth } from "@/features/auth/useAuth";
import { useI18n } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";
import { Panel } from "./Panel";

export function AccountCard({ wide = false }: { wide?: boolean }) {
  const { t, f } = useI18n();
  const { user } = useAuth();
  if (!user) return null;

  const rows = [
    { label: t.dashboard.accountType, value: t.roles[user.role] },
    { label: t.dashboard.signsInWith, value: user.provider === "GOOGLE" ? "Google" : t.dashboard.emailAndPassword },
    { label: t.dashboard.memberSince, value: f.date(user.createdAt) },
  ];

  return (
    <Panel title={t.dashboard.account}>
      <div className={cn("flex flex-col gap-5", wide && "lg:flex-row lg:items-center lg:justify-between lg:gap-10")}>
        <div className="flex min-w-0 items-center gap-4">
          <Avatar name={user.name} className="size-13 text-lg" />
          <div className="min-w-0">
            <p className="font-semibold [overflow-wrap:anywhere]">{user.name}</p>
            <p className="text-ink-soft [overflow-wrap:anywhere]">{user.email}</p>
          </div>
        </div>
        <dl
          className={cn(
            "flex flex-col divide-y divide-line border-t border-line",
            wide && "lg:flex-row lg:gap-10 lg:divide-y-0 lg:border-t-0",
          )}
        >
          {rows.map((row) => (
            <div
              key={row.label}
              className={cn("flex flex-wrap justify-between gap-x-4 py-3 last:pb-0", wide && "lg:flex-col lg:py-0")}
            >
              <dt className="text-ink-soft">{row.label}</dt>
              <dd className="font-semibold">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Panel>
  );
}

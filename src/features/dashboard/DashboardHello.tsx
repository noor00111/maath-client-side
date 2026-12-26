"use client";

import type { ReactNode } from "react";
import type { Role } from "@/features/auth/auth.types";
import { useAuth } from "@/features/auth/useAuth";
import { useI18n } from "@/i18n/LanguageProvider";
import { DashboardHeading } from "./DashboardHeading";

export function DashboardHello({ role, action }: { role: Role; action?: ReactNode }) {
  const { t } = useI18n();
  const { user } = useAuth();
  const text = { PLAYER: t.dashboard.playerText, OWNER: t.dashboard.ownerText, ADMIN: t.dashboard.adminText }[role];

  const name = user ? (
    user.name.split(" ")[0]
  ) : (
    <span aria-hidden="true" className="inline-block h-[0.8em] w-[4em] animate-pulse rounded-xl bg-line align-middle" />
  );

  return (
    <DashboardHeading
      title={
        <>
          {t.dashboard.hi} {name}
        </>
      }
      description={text}
      action={action}
    />
  );
}

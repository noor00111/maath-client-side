"use client";

import { useAuth } from "@/features/auth/useAuth";
import { roleLabel } from "./DashboardShell";

const joined = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" });

export function AccountCard() {
  const { user } = useAuth();
  if (!user) return null;

  const rows = [
    { label: "Email", value: user.email },
    { label: "Account type", value: roleLabel[user.role] },
    { label: "Signs in with", value: user.provider === "GOOGLE" ? "Google" : "Email and password" },
    { label: "Member since", value: joined.format(new Date(user.createdAt)) },
  ];

  return (
    <section aria-labelledby="account-title" className="rounded-3xl bg-white p-6 sm:p-8">
      <h2 id="account-title" className="text-xl font-semibold">
        Your account
      </h2>
      <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.label} className="min-w-0">
            <dt className="text-sm text-ink-soft">{row.label}</dt>
            <dd className="font-semibold [overflow-wrap:anywhere]">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

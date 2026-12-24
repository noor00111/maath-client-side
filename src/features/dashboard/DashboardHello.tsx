"use client";

import { useAuth } from "@/features/auth/useAuth";

export function DashboardHello({ children }: { children: string }) {
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-2">
      <h1 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-bold tracking-[-0.025em] [overflow-wrap:anywhere]">
        Hi,{" "}
        {user ? (
          user.name.split(" ")[0]
        ) : (
          <span aria-hidden="true" className="inline-block h-[0.8em] w-[4em] animate-pulse rounded-xl bg-line align-middle" />
        )}
      </h1>
      <p className="text-lg text-ink-soft">{children}</p>
    </div>
  );
}

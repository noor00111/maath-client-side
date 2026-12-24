"use client";

import { useAuth } from "@/features/auth/useAuth";
import { DashboardHeading } from "./DashboardHeading";

export function DashboardHello({ children }: { children: string }) {
  const { user } = useAuth();

  const name = user ? (
    user.name.split(" ")[0]
  ) : (
    <span aria-hidden="true" className="inline-block h-[0.8em] w-[4em] animate-pulse rounded-xl bg-line align-middle" />
  );

  return <DashboardHeading title={<>Hi, {name}</>} description={children} />;
}

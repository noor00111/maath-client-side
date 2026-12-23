"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { dashboardHome } from "@/features/auth/redirects";
import { useAuth, useLogout } from "@/features/auth/useAuth";

export const roleLabel = { PLAYER: "Player", OWNER: "Turf owner", ADMIN: "Admin" } as const;

export function DashboardShell({ children }: { children: ReactNode }) {
  const { user, isLoading, isError, refetch } = useAuth();
  const logout = useLogout();
  const pathname = usePathname();
  const router = useRouter();

  const home = user ? dashboardHome[user.role] : null;
  const wrongPlace = Boolean(home && !pathname.startsWith(home));

  useEffect(() => {
    if (isLoading || isError || logout.isPending || logout.isSuccess) return;
    if (!user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    else if (home && wrongPlace) router.replace(home);
  }, [user, isLoading, isError, home, wrongPlace, pathname, router, logout.isPending, logout.isSuccess]);

  return (
    <div className="flex min-h-svh flex-col bg-surface">
      <header className="border-b border-line bg-white">
        <div className="shell flex h-18 items-center justify-between gap-4">
          <Logo />
          {user && (
            <div className="flex min-w-0 items-center gap-3">
              <div className="hidden min-w-0 text-right sm:block">
                <p className="truncate font-semibold">{user.name}</p>
                <p className="text-sm text-ink-soft">{roleLabel[user.role]}</p>
              </div>
              <Button variant="outline" onClick={() => logout.mutate()} disabled={logout.isPending}>
                Log out
              </Button>
            </div>
          )}
        </div>
      </header>
      <main className="shell flex-1 py-10">
        {isError ? (
          <ErrorState message="We couldn't load your account." onRetry={() => refetch()} />
        ) : !user || wrongPlace ? (
          <div aria-busy="true" aria-label="Loading your dashboard" className="flex flex-col gap-4">
            <Skeleton className="h-12 w-72 max-w-full" />
            <Skeleton className="h-40" />
          </div>
        ) : (
          children
        )}
      </main>
    </div>
  );
}

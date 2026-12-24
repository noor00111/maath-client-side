"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { dashboardHome } from "@/features/auth/redirects";
import type { Role } from "@/features/auth/auth.types";
import { useAuth, useLogout } from "@/features/auth/useAuth";
import { cn } from "@/lib/cn";

export const roleLabel = { PLAYER: "Player", OWNER: "Turf owner", ADMIN: "Admin" } as const;

const sections: Record<Role, { href: string; label: string }[]> = {
  PLAYER: [
    { href: "/dashboard/player", label: "Overview" },
    { href: "/dashboard/player/bookings", label: "My bookings" },
    { href: "/dashboard/player/reviews", label: "My reviews" },
  ],
  OWNER: [
    { href: "/dashboard/owner", label: "Overview" },
    { href: "/dashboard/owner/turfs", label: "My turfs" },
    { href: "/dashboard/owner/bookings", label: "Booking requests" },
  ],
  ADMIN: [
    { href: "/dashboard/admin", label: "Overview" },
    { href: "/dashboard/admin/users", label: "Users" },
    { href: "/dashboard/admin/bookings", label: "Bookings" },
    { href: "/dashboard/admin/payments", label: "Payments" },
  ],
};

function DashboardNav({ role, pathname }: { role: Role; pathname: string }) {
  const links = sections[role];
  if (links.length < 2) return null;

  const current = links.reduce((best, link) =>
    pathname.startsWith(link.href) && link.href.length > best.href.length ? link : best,
  );

  return (
    <nav aria-label="Dashboard" className="shell flex gap-6 overflow-x-auto">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={link === current ? "page" : undefined}
          className={cn(
            "shrink-0 border-b-2 py-3 font-semibold transition-colors",
            link === current ? "border-ink text-ink" : "border-transparent text-ink-soft hover:text-ink",
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export function DashboardFallback() {
  return (
    <div className="flex min-h-svh flex-col bg-surface">
      <header className="border-b border-line bg-white">
        <div className="shell flex h-18 items-center">
          <Logo />
        </div>
      </header>
      <main className="shell flex-1 py-10">
        <div aria-busy="true" aria-label="Loading your dashboard" className="flex flex-col gap-4">
          <Skeleton className="h-12 w-72 max-w-full" />
          <Skeleton className="h-40" />
        </div>
      </main>
    </div>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const { user, isLoading, isError, refetch } = useAuth();
  const logout = useLogout();
  const pathname = usePathname();
  const router = useRouter();

  const home = user ? dashboardHome[user.role] : null;
  const wrongPlace = Boolean(home && !pathname.startsWith(home));
  const leaving = (!isLoading && !user) || wrongPlace;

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
        {user && !wrongPlace && <DashboardNav role={user.role} pathname={pathname} />}
      </header>
      <main className="shell flex-1 py-10">
        {isError ? (
          <ErrorState message="We couldn't load your account." onRetry={() => refetch()} />
        ) : leaving ? (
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

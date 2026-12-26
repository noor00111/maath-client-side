"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { Logo } from "@/components/layout/Logo";
import { SkipLink } from "@/components/layout/SkipLink";
import { Avatar } from "@/components/ui/Avatar";
import { ErrorState } from "@/components/ui/ErrorState";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Skeleton } from "@/components/ui/Skeleton";
import { dashboardHome } from "@/features/auth/redirects";
import type { Role } from "@/features/auth/auth.types";
import { useAuth, useLogout } from "@/features/auth/useAuth";
import { useI18n } from "@/i18n/LanguageProvider";
import type { Messages } from "@/i18n/messages/en";
import { useAppPath } from "@/i18n/useAppPath";
import { cn } from "@/lib/cn";

type NavLink = { href: string; label: string; icon: IconName };

function linksFor(role: Role, t: Messages): NavLink[] {
  const home: NavLink = { href: dashboardHome[role], label: t.dashboard.overview, icon: "home" };

  if (role === "PLAYER") {
    return [
      home,
      { href: "/dashboard/player/bookings", label: t.myBookings.title, icon: "calendar" },
      { href: "/dashboard/player/reviews", label: t.reviews.mine, icon: "star" },
    ];
  }

  if (role === "OWNER") {
    return [
      home,
      { href: "/dashboard/owner/turfs", label: t.myTurfs.title, icon: "pitch" },
      { href: "/dashboard/owner/bookings", label: t.ownerBookings.title, icon: "inbox" },
    ];
  }

  return [
    home,
    { href: "/dashboard/admin/users", label: t.users.title, icon: "users" },
    { href: "/dashboard/admin/bookings", label: t.admin.bookings, icon: "calendar" },
    { href: "/dashboard/admin/payments", label: t.payments.title, icon: "card" },
  ];
}

function currentLink(links: NavLink[], pathname: string) {
  return links.reduce((best, link) =>
    pathname.startsWith(link.href) && link.href.length > best.href.length ? link : best,
  );
}

function LoadingBlocks() {
  const { t } = useI18n();

  return (
    <div aria-busy="true" aria-label={t.dashboard.loading} className="flex flex-col gap-4">
      <Skeleton className="h-12 w-72 max-w-full" />
      <Skeleton className="h-56" />
      <Skeleton className="h-40" />
    </div>
  );
}

const sideItem = "flex min-h-11 items-center gap-3 rounded-xl px-3 font-medium transition-colors";

function Frame({
  children,
  side,
  tabs,
  tools,
}: {
  children: ReactNode;
  side?: ReactNode;
  tabs?: ReactNode;
  tools?: ReactNode;
}) {
  return (
    <div className="min-h-svh bg-surface lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      <SkipLink />
      <aside className="sticky top-0 hidden h-svh flex-col gap-8 overflow-y-auto bg-pitch-deep p-4 text-white lg:flex">
        <div className="px-3 pt-3">
          <Logo light />
        </div>
        {side}
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-pitch-deep px-4 text-white lg:hidden">
          <Logo light />
          <div className="flex items-center">{tools}</div>
        </header>
        <main id="content" className="mx-auto w-full max-w-6xl flex-1 px-4 pt-7 pb-28 sm:px-8 lg:pt-10 lg:pb-14">
          {children}
        </main>
      </div>
      {tabs}
    </div>
  );
}

export function DashboardFallback() {
  return (
    <Frame>
      <LoadingBlocks />
    </Frame>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const { user, isLoading, isError, refetch } = useAuth();
  const logout = useLogout();
  const pathname = useAppPath();
  const router = useRouter();

  const home = user ? dashboardHome[user.role] : null;
  const wrongPlace = Boolean(home && !pathname.startsWith(home));

  useEffect(() => {
    if (isLoading || isError || logout.isPending || logout.isSuccess) return;
    if (!user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    else if (home && wrongPlace) router.replace(home);
  }, [user, isLoading, isError, home, wrongPlace, pathname, router, logout.isPending, logout.isSuccess]);

  const links = user && !wrongPlace ? linksFor(user.role, t) : [];
  const current = links.length > 0 ? currentLink(links, pathname) : null;

  const side = user && (
    <>
      <nav aria-label={t.dashboard.nav}>
        <ul className="flex flex-col gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={link === current ? "page" : undefined}
                className={cn(
                  sideItem,
                  link === current ? "bg-lime text-ink" : "text-white/80 hover:bg-white/10 hover:text-white",
                )}
              >
                <Icon name={link.icon} />
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto flex flex-col gap-1">
        <Link href="/" className={cn(sideItem, "text-white/80 hover:bg-white/10 hover:text-white")}>
          <Icon name="external" />
          {t.dashboard.toSite}
        </Link>
        <LanguageSwitch className="gap-3 text-white/80 hover:bg-white/10 hover:text-white" />
        <button
          type="button"
          onClick={() => logout.mutate()}
          disabled={logout.isPending}
          className={cn(sideItem, "text-white/80 hover:bg-white/10 hover:text-white")}
        >
          <Icon name="logout" />
          {t.nav.logOut}
        </button>
        <div className="mt-3 flex items-center gap-3 border-t border-white/15 px-2 pt-4">
          <Avatar name={user.name} />
          <div className="min-w-0">
            <p className="truncate font-semibold">{user.name}</p>
            <p className="text-sm text-white/70">{t.roles[user.role]}</p>
          </div>
        </div>
      </div>
    </>
  );

  const tools = user && (
    <>
      <LanguageSwitch className="hover:bg-white/10" />
      <button
        type="button"
        aria-label={t.nav.logOut}
        onClick={() => logout.mutate()}
        disabled={logout.isPending}
        className="grid size-11 place-items-center rounded-xl hover:bg-white/10"
      >
        <Icon name="logout" />
      </button>
    </>
  );

  const tabs = links.length > 0 && (
    <nav
      aria-label={t.dashboard.nav}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="flex">
        {links.map((link) => (
          <li key={link.href} className="min-w-0 flex-1">
            <Link
              href={link.href}
              aria-current={link === current ? "page" : undefined}
              className={cn(
                "flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-center text-xs leading-tight font-semibold",
                link === current ? "text-pitch" : "text-ink-soft",
              )}
            >
              <span className={cn("rounded-full px-4 py-1 transition-colors", link === current && "bg-mint")}>
                <Icon name={link.icon} />
              </span>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <Frame side={side} tabs={tabs} tools={tools}>
      {isError ? (
        <ErrorState message={t.dashboard.accountFailed} onRetry={() => refetch()} />
      ) : user && !wrongPlace ? (
        children
      ) : (
        <LoadingBlocks />
      )}
    </Frame>
  );
}

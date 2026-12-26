"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useI18n } from "@/i18n/LanguageProvider";
import { useAppPath } from "@/i18n/useAppPath";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { Pagination } from "@/components/ui/Pagination";
import { SearchField } from "@/components/ui/SearchField";
import { Select } from "@/components/ui/Select";
import { Skeleton } from "@/components/ui/Skeleton";
import type { Role } from "@/features/auth/auth.types";
import { useAuth } from "@/features/auth/useAuth";
import { DashboardHeading } from "@/features/dashboard/DashboardHeading";
import { Avatar } from "@/components/ui/Avatar";
import type { I18n } from "@/i18n";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import { useChangeRole, useChangeStatus, useUsers } from "../useUsers";
import type { AdminUser, UserFilters, UserStatus } from "../user.types";

type Tab = { label: string; role?: Role; status?: UserStatus };

const roles = ["PLAYER", "OWNER", "ADMIN"] as const;

function readRole(value: string | null) {
  return roles.find((role) => role === value);
}

function usage(user: AdminUser, count: I18n["count"]) {
  const { turfs, bookings } = user._count;
  const parts = [];
  if (turfs > 0 || user.role === "OWNER") parts.push(count("turf", turfs));
  if (bookings > 0 || user.role === "PLAYER") parts.push(count("booking", bookings));
  return parts.join(", ");
}

function RoleControl({ user }: { user: AdminUser }) {
  const { t, known } = useI18n();
  const change = useChangeRole();
  const [role, setRole] = useState<Role>(user.role);
  const changed = role !== user.role;

  const save = () =>
    change.mutate(
      { id: user.id, role },
      {
        onSuccess: (updated) => toast.success(t.users.nowRole(updated.name, updated.role)),
        onError: (error) => {
          setRole(user.role);
          toast.error(known(errorMessage(error)));
        },
      },
    );

  return (
    <div className="flex flex-col gap-2">
      <Select
        label={t.users.role}
        options={roles.map((value) => ({ value, label: t.roles[value] }))}
        value={role}
        onChange={(event) => setRole(event.target.value as Role)}
        disabled={change.isPending}
      />
      {changed && (
        <div className="flex flex-wrap gap-2">
          <Button onClick={save} disabled={change.isPending}>
            {change.isPending ? t.common.saving : t.users.saveRole}
          </Button>
          <Button variant="ghost" onClick={() => setRole(user.role)} disabled={change.isPending}>
            {t.common.cancel}
          </Button>
        </div>
      )}
    </div>
  );
}

function StatusControl({ user }: { user: AdminUser }) {
  const { t, known } = useI18n();
  const change = useChangeStatus();
  const [confirming, setConfirming] = useState(false);
  const blocked = user.status === "BLOCKED";
  const firstName = user.name.split(" ")[0];

  const setStatus = (status: UserStatus) =>
    change.mutate(
      { id: user.id, status },
      {
        onSuccess: () =>
          toast.success(status === "BLOCKED" ? t.users.isBlocked(firstName) : t.users.canLogIn(firstName)),
        onError: (error) => toast.error(known(errorMessage(error))),
        onSettled: () => setConfirming(false),
      },
    );

  if (blocked) {
    return (
      <Button variant="outline" onClick={() => setStatus("ACTIVE")} disabled={change.isPending}>
        {change.isPending ? t.users.unblocking : t.users.unblock}
      </Button>
    );
  }

  if (confirming) {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-sm">{t.users.confirmBlock(firstName, user.role === "OWNER")}</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="danger" onClick={() => setStatus("BLOCKED")} disabled={change.isPending}>
            {change.isPending ? t.users.blocking : t.users.yesBlock}
          </Button>
          <Button variant="ghost" onClick={() => setConfirming(false)}>
            {t.users.keep}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Button variant="ghostDanger" onClick={() => setConfirming(true)} className="self-start">
      {t.users.block}
    </Button>
  );
}

function UserRow({ user, isMe }: { user: AdminUser; isMe: boolean }) {
  const { t, f, count } = useI18n();
  const blocked = user.status === "BLOCKED";
  const used = usage(user, count);

  return (
    <li className="card grid gap-5 p-5 sm:p-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] md:items-start">
      <div className="flex min-w-0 gap-4">
        <Avatar name={user.name} />
        <div className="flex min-w-0 flex-col gap-1">
          <p className="flex flex-wrap items-center gap-2">
            <span className="text-lg font-semibold [overflow-wrap:anywhere]">{user.name}</span>
            {isMe && <span className="rounded-full bg-mint px-2.5 py-0.5 text-sm font-semibold">{t.users.you}</span>}
            {blocked && (
              <span className="rounded-full bg-danger/10 px-2.5 py-0.5 text-sm font-semibold text-danger">
                {t.users.blocked}
              </span>
            )}
          </p>
          <a
            href={`mailto:${user.email}`}
            className="text-ink-soft [overflow-wrap:anywhere] hover:underline hover:underline-offset-4"
          >
            {user.email}
          </a>
          <p className="text-sm text-ink-soft">
            {t.users.joined(f.date(user.createdAt), user.provider === "GOOGLE")}
            {used && ` · ${used}`}
          </p>
        </div>
      </div>

      {isMe ? (
        <p className="text-sm text-ink-soft md:col-span-2">
          {t.roles[user.role]}. {t.users.self}
        </p>
      ) : (
        <>
          <RoleControl key={user.role} user={user} />
          <div className="flex flex-col gap-1.5">
            <p className="text-sm font-semibold">{t.users.access}</p>
            <StatusControl key={user.status} user={user} />
          </div>
        </>
      )}
    </li>
  );
}

export function UsersList() {
  const { t, f, count } = useI18n();
  const searchParams = useSearchParams();
  const pathname = useAppPath();
  const router = useRouter();
  const { user: me } = useAuth();

  const search = searchParams.get("search")?.trim() || undefined;
  const role = readRole(searchParams.get("role"));
  const status = searchParams.get("status") === "BLOCKED" ? "BLOCKED" : undefined;
  const pageParam = Number(searchParams.get("page"));
  const page = Number.isInteger(pageParam) && pageParam > 1 ? pageParam : 1;
  const filters: UserFilters = { search, role, status, page };
  const { data, isPending, isError, error, refetch, isPlaceholderData } = useUsers(filters);

  const hrefFor = (next: Partial<UserFilters>) => {
    const params = new URLSearchParams();
    if (next.search) params.set("search", next.search);
    if (next.role) params.set("role", next.role);
    if (next.status) params.set("status", next.status);
    if (next.page && next.page > 1) params.set("page", String(next.page));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  const tabs: Tab[] = [
    { label: t.users.tabs.all },
    { label: t.users.tabs.PLAYER, role: "PLAYER" },
    { label: t.users.tabs.OWNER, role: "OWNER" },
    { label: t.users.tabs.ADMIN, role: "ADMIN" },
    { label: t.users.tabs.BLOCKED, status: "BLOCKED" },
  ];
  const activeTab = tabs.find((tab) => tab.role === role && tab.status === status) ?? tabs[0];

  return (
    <div className="flex flex-col gap-8">
      <DashboardHeading title={t.users.title} description={t.users.text} />

      <div className="flex flex-col gap-4">
        <SearchField
          value={search ?? ""}
          onCommit={(text) => router.replace(hrefFor({ search: text, role, status }), { scroll: false })}
          label={t.users.search}
          placeholder={t.users.searchHint}
        />
        <FilterTabs
          label={t.users.filter}
          tabs={tabs.map((tab) => ({
            label: tab.label,
            href: hrefFor({ search, role: tab.role, status: tab.status }),
            active: tab === activeTab,
          }))}
        />
      </div>

      {isPending ? (
        <div aria-busy="true" aria-label={t.users.loading} className="flex flex-col gap-4">
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
        </div>
      ) : isError ? (
        <ErrorState message={errorMessage(error, t.users.loadFailed)} onRetry={() => refetch()} />
      ) : data.users.length === 0 ? (
        data.meta.total > 0 ? (
          <EmptyState
            title={t.common.emptyPage}
            message={t.common.onlyPages(f.num(data.meta.totalPages))}
            action={<ButtonLink href={hrefFor({ search, role, status })}>{t.common.firstPage}</ButtonLink>}
          />
        ) : (
          <EmptyState
            title={search ? t.users.nobody(search) : t.users.noneIn}
            message={search ? t.users.nobodyText : t.users.noneText}
            action={search || role || status ? <ButtonLink href={pathname}>{t.users.showAll}</ButtonLink> : undefined}
          />
        )
      ) : (
        <>
          <p aria-live="polite" className="font-semibold">
            {count("person", data.meta.total)}
          </p>
          <ul className={cn("flex flex-col gap-4 transition-opacity", isPlaceholderData && "opacity-60")}>
            {data.users.map((user) => (
              <UserRow key={user.id} user={user} isMe={user.id === me?.id} />
            ))}
          </ul>
          <Pagination
            page={page}
            totalPages={data.meta.totalPages}
            hrefFor={(next) => hrefFor({ search, role, status, page: next })}
          />
        </>
      )}
    </div>
  );
}

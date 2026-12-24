"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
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
import { roleLabel } from "@/features/dashboard/DashboardShell";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import { useChangeRole, useChangeStatus, useUsers } from "../useUsers";
import type { AdminUser, UserFilters, UserStatus } from "../user.types";

const tabs: { label: string; role?: Role; status?: UserStatus }[] = [
  { label: "Everyone" },
  { label: "Players", role: "PLAYER" },
  { label: "Owners", role: "OWNER" },
  { label: "Admins", role: "ADMIN" },
  { label: "Blocked", status: "BLOCKED" },
];

const roleOptions = (["PLAYER", "OWNER", "ADMIN"] as const).map((role) => ({ value: role, label: roleLabel[role] }));

const joined = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Dhaka" });

function readRole(value: string | null) {
  return value === "PLAYER" || value === "OWNER" || value === "ADMIN" ? value : undefined;
}

function usage(user: AdminUser) {
  const { turfs, bookings } = user._count;
  const parts = [];
  if (turfs > 0 || user.role === "OWNER") parts.push(`${turfs} ${turfs === 1 ? "turf" : "turfs"}`);
  if (bookings > 0 || user.role === "PLAYER") parts.push(`${bookings} ${bookings === 1 ? "booking" : "bookings"}`);
  return parts.join(", ");
}

function RoleControl({ user }: { user: AdminUser }) {
  const change = useChangeRole();
  const [role, setRole] = useState<Role>(user.role);
  const changed = role !== user.role;

  const save = () =>
    change.mutate(
      { id: user.id, role },
      {
        onSuccess: (updated) => toast.success(`${updated.name} is now ${updated.role === "ADMIN" ? "an" : "a"} ${roleLabel[updated.role].toLowerCase()}`),
        onError: (error) => {
          setRole(user.role);
          toast.error(errorMessage(error));
        },
      },
    );

  return (
    <div className="flex flex-col gap-2">
      <Select
        label="Role"
        options={roleOptions}
        value={role}
        onChange={(event) => setRole(event.target.value as Role)}
        disabled={change.isPending}
      />
      {changed && (
        <div className="flex flex-wrap gap-2">
          <Button onClick={save} disabled={change.isPending}>
            {change.isPending ? "Saving..." : "Save role"}
          </Button>
          <Button variant="ghost" onClick={() => setRole(user.role)} disabled={change.isPending}>
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
}

function StatusControl({ user }: { user: AdminUser }) {
  const change = useChangeStatus();
  const [confirming, setConfirming] = useState(false);
  const blocked = user.status === "BLOCKED";
  const firstName = user.name.split(" ")[0];

  const setStatus = (status: UserStatus) =>
    change.mutate(
      { id: user.id, status },
      {
        onSuccess: () => toast.success(status === "BLOCKED" ? `${firstName} is blocked` : `${firstName} can log in again`),
        onError: (error) => toast.error(errorMessage(error)),
        onSettled: () => setConfirming(false),
      },
    );

  if (blocked) {
    return (
      <Button variant="outline" onClick={() => setStatus("ACTIVE")} disabled={change.isPending}>
        {change.isPending ? "Unblocking..." : "Unblock"}
      </Button>
    );
  }

  if (confirming) {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-sm">
          Block {firstName}? They&apos;re logged out on their next click
          {user.role === "OWNER" ? ", and their turfs leave the listing" : ""}.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button variant="danger" onClick={() => setStatus("BLOCKED")} disabled={change.isPending}>
            {change.isPending ? "Blocking..." : "Yes, block"}
          </Button>
          <Button variant="ghost" onClick={() => setConfirming(false)}>
            Keep
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Button variant="ghostDanger" onClick={() => setConfirming(true)} className="self-start">
      Block
    </Button>
  );
}

function UserRow({ user, isMe }: { user: AdminUser; isMe: boolean }) {
  const blocked = user.status === "BLOCKED";

  return (
    <li className="grid gap-5 rounded-3xl bg-white p-5 sm:p-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] md:items-start">
      <div className="flex min-w-0 flex-col gap-1">
        <p className="flex flex-wrap items-center gap-2">
          <span className="text-lg font-semibold [overflow-wrap:anywhere]">{user.name}</span>
          {isMe && <span className="rounded-full bg-lime px-2.5 py-0.5 text-sm font-semibold">You</span>}
          {blocked && <span className="rounded-full bg-danger/10 px-2.5 py-0.5 text-sm font-semibold text-danger">Blocked</span>}
        </p>
        <a href={`mailto:${user.email}`} className="text-ink-soft [overflow-wrap:anywhere] hover:underline hover:underline-offset-4">
          {user.email}
        </a>
        <p className="text-sm text-ink-soft">
          Joined {joined.format(new Date(user.createdAt))} with {user.provider === "GOOGLE" ? "Google" : "email"}
          {usage(user) && `. ${usage(user)}`}
        </p>
      </div>

      {isMe ? (
        <p className="text-sm text-ink-soft md:col-span-2">
          {roleLabel[user.role]}. You can&apos;t change your own role or block yourself.
        </p>
      ) : (
        <>
          <RoleControl key={user.role} user={user} />
          <div className="flex flex-col gap-1.5">
            <p className="text-sm font-semibold">Access</p>
            <StatusControl key={user.status} user={user} />
          </div>
        </>
      )}
    </li>
  );
}

export function UsersList() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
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

  const activeTab = tabs.find((tab) => tab.role === role && tab.status === status) ?? tabs[0];

  return (
    <div className="flex flex-col gap-8">
      <DashboardHeading
        title="Users"
        description="Find anyone by name or email. Make a player a turf owner, or block an account. Changes work on the user's next click."
      />

      <div className="flex flex-col gap-4">
        <SearchField
          value={search ?? ""}
          onCommit={(text) => router.replace(hrefFor({ search: text, role, status }), { scroll: false })}
          label="Search users"
          placeholder="Search by name or email"
        />
        <FilterTabs
          label="Filter users"
          tabs={tabs.map((tab) => ({
            label: tab.label,
            href: hrefFor({ search, role: tab.role, status: tab.status }),
            active: tab === activeTab,
          }))}
        />
      </div>

      {isPending ? (
        <div aria-busy="true" aria-label="Loading users" className="flex flex-col gap-4">
          <Skeleton className="h-32 rounded-3xl" />
          <Skeleton className="h-32 rounded-3xl" />
          <Skeleton className="h-32 rounded-3xl" />
        </div>
      ) : isError ? (
        <ErrorState message={errorMessage(error, "We couldn't load the users.")} onRetry={() => refetch()} />
      ) : data.users.length === 0 ? (
        data.meta.total > 0 ? (
          <EmptyState
            title="This page is empty"
            message={`There are only ${data.meta.totalPages} pages.`}
            action={<ButtonLink href={hrefFor({ search, role, status })}>Go to the first page</ButtonLink>}
          />
        ) : (
          <EmptyState
            title={search ? `Nobody matches “${search}”` : `No ${activeTab.label.toLowerCase()} yet`}
            message={search ? "Check the spelling, or search by email instead." : "People show up here as they sign up."}
            action={search || role || status ? <ButtonLink href={pathname}>Show everyone</ButtonLink> : undefined}
          />
        )
      ) : (
        <>
          <p aria-live="polite" className="font-semibold">
            {data.meta.total} {data.meta.total === 1 ? "person" : "people"}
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

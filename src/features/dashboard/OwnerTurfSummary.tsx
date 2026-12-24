"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useMyTurfs } from "@/features/turfs/useTurfs";
import { errorMessage } from "@/lib/api";

export function OwnerTurfSummary() {
  const { data: turfs, isPending, isError, error, refetch } = useMyTurfs();

  if (isPending) return <Skeleton className="h-40 rounded-3xl" />;
  if (isError) return <ErrorState message={errorMessage(error, "We couldn't load your turfs.")} onRetry={() => refetch()} />;

  if (turfs.length === 0) {
    return (
      <EmptyState
        title="No turfs yet"
        message="Add your first turf. Once players book it, the requests and revenue show up here."
        action={<ButtonLink href="/dashboard/owner/turfs/new">Add a turf</ButtonLink>}
      />
    );
  }

  const listed = turfs.filter((turf) => turf.isActive).length;
  const stats = [
    { label: "Turfs", value: turfs.length },
    { label: "Listed", value: listed },
    { label: "Hidden", value: turfs.length - listed },
  ];

  return (
    <section aria-labelledby="turfs-title" className="flex flex-col gap-6 rounded-3xl bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="turfs-title" className="text-xl font-semibold">
          Your turfs
        </h2>
        <ButtonLink href="/dashboard/owner/turfs" variant="outline">
          Manage turfs
        </ButtonLink>
      </div>
      <dl className="grid grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl bg-surface p-4">
            <dt className="text-sm text-ink-soft">{stat.label}</dt>
            <dd className="text-3xl font-bold tracking-[-0.02em]">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-ink-soft">
        Players&apos; bookings wait for you in{" "}
        <Link href="/dashboard/owner/bookings" className="font-semibold text-ink underline underline-offset-4">
          Booking requests
        </Link>
        .
      </p>
    </section>
  );
}

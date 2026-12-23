"use client";

import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { TurfCard, TurfCardSkeleton } from "@/features/turfs/components/TurfCard";
import { useTurfs } from "@/features/turfs/useTurfs";

const newest = { sort: "newest", page: 1 } as const;

export function FeaturedGrid() {
  const { data, isPending, isError } = useTurfs(newest, 4);

  if (isError) {
    return (
      <EmptyState
        className="mt-10"
        title="Turfs didn't load"
        message="The list is taking a break. You can still browse every turf on the listing page."
        action={<ButtonLink href="/turfs">Browse turfs</ButtonLink>}
      />
    );
  }

  if (!isPending && data.turfs.length === 0) {
    return (
      <EmptyState
        className="mt-10"
        title="No turfs listed yet"
        message="Owners are adding their turfs. Check back soon."
      />
    );
  }

  return (
    <>
      <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" aria-busy={isPending}>
        {isPending
          ? Array.from({ length: 4 }, (_, index) => (
              <li key={index}>
                <TurfCardSkeleton />
              </li>
            ))
          : data.turfs.map((turf) => (
              <li key={turf.id} className="flex">
                <TurfCard turf={turf} />
              </li>
            ))}
      </ul>
      <p className="mt-4 text-sm text-ink-soft">Sample listings until turf owners add their own.</p>
    </>
  );
}

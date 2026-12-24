"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { Stars } from "@/features/reviews/components/Stars";
import type { LatestReview } from "@/features/reviews/review.types";
import { useLatestReviews } from "@/features/reviews/useReviews";
import { formatDate } from "@/lib/dates";
import { SectionHeading } from "./SectionHeading";

function ReviewCard({ review }: { review: LatestReview }) {
  return (
    <li className="flex min-w-0 flex-col gap-4 rounded-3xl bg-surface p-6">
      <Stars rating={review.rating} size="sm" />
      <blockquote className="flex-1 text-lg [overflow-wrap:anywhere]">
        <p className="line-clamp-5">{review.comment}</p>
      </blockquote>
      <div className="text-sm">
        <p className="font-semibold [overflow-wrap:anywhere]">{review.player.name}</p>
        <p className="text-ink-soft">
          Played at{" "}
          <Link href={`/turfs/${review.turf.slug}#reviews`} className="font-semibold text-ink underline underline-offset-4">
            {review.turf.name}
          </Link>
          , {formatDate(review.createdAt)}
        </p>
      </div>
    </li>
  );
}

function LatestReviews() {
  const { data: reviews, isPending, isError, refetch } = useLatestReviews();

  if (isPending) {
    return (
      <div aria-busy="true" aria-label="Loading reviews" className="grid gap-4 sm:grid-cols-2">
        <Skeleton className="h-52 rounded-3xl" />
        <Skeleton className="h-52 rounded-3xl" />
      </div>
    );
  }

  if (isError) {
    return <ErrorState message="We couldn't load the latest reviews." onRetry={() => refetch()} />;
  }

  if (reviews.length === 0) {
    return (
      <EmptyState
        title="No reviews yet"
        message="The first reviews will appear here after the first games are played."
        action={
          <ButtonLink href="/turfs" variant="outline">
            Find a turf
          </ButtonLink>
        }
      />
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </ul>
  );
}

export function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="shell py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <SectionHeading id="reviews-title" title="Reviews from real games">
          Only a player whose booking was completed can review that turf, once per game.
        </SectionHeading>
        <LatestReviews />
      </div>
    </section>
  );
}

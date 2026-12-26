"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/LanguageProvider";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { Stars } from "@/features/reviews/components/Stars";
import type { LatestReview } from "@/features/reviews/review.types";
import { useLatestReviews } from "@/features/reviews/useReviews";
import { SectionHeading } from "./SectionHeading";

function ReviewCard({ review }: { review: LatestReview }) {
  const { t, f } = useI18n();
  return (
    <li className="card flex min-w-0 flex-col gap-4 p-6">
      <Stars rating={review.rating} size="sm" />
      <blockquote className="flex-1 text-lg [overflow-wrap:anywhere]">
        <p className="line-clamp-5">{review.comment}</p>
      </blockquote>
      <div className="text-sm">
        <p className="font-semibold [overflow-wrap:anywhere]">{review.player.name}</p>
        <p className="text-ink-soft">
          {t.home.reviews.playedAt}{" "}
          <Link
            href={`/turfs/${review.turf.slug}#reviews`}
            className="font-semibold text-ink underline underline-offset-4"
          >
            {review.turf.name}
          </Link>
          , {f.date(review.createdAt)}
        </p>
      </div>
    </li>
  );
}

function LatestReviews() {
  const { t } = useI18n();
  const { data: reviews, isPending, isError, refetch } = useLatestReviews();

  if (isPending) {
    return (
      <div aria-busy="true" aria-label={t.home.reviews.loading} className="grid gap-4 sm:grid-cols-2">
        <Skeleton className="h-52 rounded-2xl" />
        <Skeleton className="h-52 rounded-2xl" />
      </div>
    );
  }

  if (isError) {
    return <ErrorState message={t.home.reviews.failed} onRetry={() => refetch()} />;
  }

  if (reviews.length === 0) {
    return (
      <EmptyState
        title={t.home.reviews.empty}
        message={t.home.reviews.emptyText}
        action={
          <ButtonLink href="/turfs" variant="outline">
            {t.common.findTurf}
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
  const { t } = useI18n();
  return (
    <section aria-labelledby="reviews-title" className="shell py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <SectionHeading id="reviews-title" title={t.home.reviews.title}>
          {t.home.reviews.text}
        </SectionHeading>
        <LatestReviews />
      </div>
    </section>
  );
}

"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { errorMessage } from "@/lib/api";
import type { TurfReview } from "../review.types";
import { useTurfReviews } from "../useReviews";
import { Stars } from "./Stars";

function ReviewItem({ review }: { review: TurfReview }) {
  const { f } = useI18n();
  return (
    <li className="flex flex-col gap-2 rounded-2xl bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="font-semibold [overflow-wrap:anywhere]">{review.player.name}</p>
        <p className="text-sm text-ink-soft">{f.date(review.createdAt)}</p>
      </div>
      <Stars rating={review.rating} size="sm" />
      {review.comment && <p className="whitespace-pre-line [overflow-wrap:anywhere]">{review.comment}</p>}
    </li>
  );
}

type TurfReviewsProps = {
  turfId: string;
  ratingAvg: number;
  reviewCount: number;
  className?: string;
};

export function TurfReviews({ turfId, ratingAvg, reviewCount, className }: TurfReviewsProps) {
  const { t, f, count } = useI18n();
  const { data, isPending, isError, error, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useTurfReviews(turfId);
  const reviews = data?.pages.flatMap((page) => page.reviews) ?? [];

  return (
    <section id="reviews" aria-labelledby="reviews-title" className={className}>
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="reviews-title" className="title-sm">
            {t.reviews.title}
          </h2>
          {reviewCount > 0 && (
            <p className="flex flex-wrap items-center gap-2">
              <Stars rating={ratingAvg} />
              <span className="font-semibold">{f.rating(ratingAvg)}</span>
              <span className="text-ink-soft">{t.reviews.from(count("review", reviewCount))}</span>
            </p>
          )}
        </div>

        {isPending ? (
          <div aria-busy="true" aria-label={t.reviews.loading} className="flex flex-col gap-3">
            <Skeleton className="h-28 rounded-2xl" />
            <Skeleton className="h-28 rounded-2xl" />
          </div>
        ) : isError ? (
          <ErrorState message={errorMessage(error, t.reviews.loadFailed)} onRetry={() => refetch()} />
        ) : reviews.length === 0 ? (
          <p className="max-w-prose text-ink-soft">{t.reviews.none}</p>
        ) : (
          <>
            <ul className="flex flex-col gap-3">
              {reviews.map((review) => (
                <ReviewItem key={review.id} review={review} />
              ))}
            </ul>
            {hasNextPage && (
              <Button
                variant="outline"
                className="self-start"
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
              >
                {isFetchingNextPage ? t.common.loading : t.reviews.more}
              </Button>
            )}
          </>
        )}
      </div>
    </section>
  );
}

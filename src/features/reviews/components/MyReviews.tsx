"use client";

import { AnimatePresence, motion, useIsPresent } from "motion/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useI18n } from "@/i18n/LanguageProvider";
import { useAppPath } from "@/i18n/useAppPath";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Pagination } from "@/components/ui/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { rowMotion } from "@/lib/rowMotion";
import { DashboardHeading } from "@/features/dashboard/DashboardHeading";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import type { MyReview, ReviewTarget } from "../review.types";
import { useDeleteReview, useMyReviews } from "../useReviews";
import { ReviewDialog } from "./ReviewDialog";
import { Stars } from "./Stars";

function toTarget(review: MyReview, game: string): ReviewTarget {
  return {
    bookingId: review.bookingId,
    turfName: review.turf.name,
    game,
    review: { id: review.id, rating: review.rating, comment: review.comment },
  };
}

function ReviewCard({ review, onEdit }: { review: MyReview; onEdit: (target: ReviewTarget) => void }) {
  const { t, f, known } = useI18n();
  const remove = useDeleteReview();
  const [confirming, setConfirming] = useState(false);
  const isPresent = useIsPresent();
  const game = `${f.day(review.booking.bookingDate)}, ${f.hourRange(review.booking.startHour)}`;

  const deleteReview = () =>
    remove.mutate(review.id, {
      onSuccess: () => toast.success(t.reviews.deleted),
      onError: (error) => {
        setConfirming(false);
        toast.error(known(errorMessage(error)));
      },
    });

  return (
    <motion.li {...rowMotion} inert={!isPresent} className="card flex flex-col gap-4 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="title-sm [overflow-wrap:anywhere]">
            <Link href={`/turfs/${review.turf.slug}#reviews`} className="hover:underline hover:underline-offset-4">
              {review.turf.name}
            </Link>
          </h2>
          <p className="text-ink-soft">{t.reviews.played(game)}</p>
        </div>
        <Stars rating={review.rating} />
      </div>

      <p className={cn("whitespace-pre-line [overflow-wrap:anywhere]", !review.comment && "text-ink-soft")}>
        {review.comment ?? t.reviews.noWords}
      </p>

      <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-soft">
          {confirming ? t.reviews.confirmDelete : t.reviews.posted(f.date(review.createdAt))}
        </p>
        <div className="flex flex-wrap gap-2">
          {confirming ? (
            <>
              <Button variant="danger" onClick={deleteReview} disabled={remove.isPending}>
                {remove.isPending ? t.reviews.deleting : t.reviews.yesDelete}
              </Button>
              <Button variant="ghost" onClick={() => setConfirming(false)}>
                {t.common.keepIt}
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => onEdit(toTarget(review, game))}>
                {t.reviews.edit}
              </Button>
              <Button variant="ghostDanger" onClick={() => setConfirming(true)}>
                {t.reviews.delete}
              </Button>
            </>
          )}
        </div>
      </div>
    </motion.li>
  );
}

export function MyReviews() {
  const { t, f } = useI18n();
  const searchParams = useSearchParams();
  const pathname = useAppPath();
  const pageParam = Number(searchParams.get("page"));
  const page = Number.isInteger(pageParam) && pageParam > 1 ? pageParam : 1;
  const { data, isPending, isError, error, refetch, isPlaceholderData } = useMyReviews(page);
  const [editing, setEditing] = useState<ReviewTarget | null>(null);

  return (
    <div className="flex flex-col gap-8">
      <DashboardHeading title={t.reviews.mine} description={t.reviews.mineText} />

      {isPending ? (
        <div aria-busy="true" aria-label={t.reviews.loading} className="flex flex-col gap-4">
          <Skeleton className="h-48 rounded-2xl" />
          <Skeleton className="h-48 rounded-2xl" />
        </div>
      ) : isError ? (
        <ErrorState message={errorMessage(error, t.reviews.mineFailed)} onRetry={() => refetch()} />
      ) : data.reviews.length === 0 ? (
        data.meta.total > 0 ? (
          <EmptyState
            title={t.common.emptyPage}
            message={t.reviews.pages(f.num(data.meta.totalPages))}
            action={<ButtonLink href={pathname}>{t.common.firstPage}</ButtonLink>}
          />
        ) : (
          <EmptyState
            title={t.reviews.empty}
            message={t.reviews.emptyText}
            action={<ButtonLink href="/dashboard/player/bookings">{t.reviews.toBookings}</ButtonLink>}
          />
        )
      ) : (
        <>
          <ul className={cn("flex flex-col gap-4 transition-opacity", isPlaceholderData && "opacity-60")}>
            <AnimatePresence initial={false}>
              {data.reviews.map((review) => (
                <ReviewCard key={review.id} review={review} onEdit={setEditing} />
              ))}
            </AnimatePresence>
          </ul>
          <Pagination
            page={page}
            totalPages={data.meta.totalPages}
            hrefFor={(next) => (next <= 1 ? pathname : `${pathname}?page=${next}`)}
          />
        </>
      )}

      <ReviewDialog target={editing} onClose={() => setEditing(null)} />
    </div>
  );
}

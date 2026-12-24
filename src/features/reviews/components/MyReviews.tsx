"use client";

import { AnimatePresence, motion, useIsPresent } from "motion/react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Pagination } from "@/components/ui/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { hourRange } from "@/features/bookings/booking.options";
import { rowMotion } from "@/lib/rowMotion";
import { DashboardHeading } from "@/features/dashboard/DashboardHeading";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import { formatDate, formatDay } from "@/lib/dates";
import type { MyReview, ReviewTarget } from "../review.types";
import { useDeleteReview, useMyReviews } from "../useReviews";
import { ReviewDialog } from "./ReviewDialog";
import { Stars } from "./Stars";

function toTarget(review: MyReview): ReviewTarget {
  return {
    bookingId: review.bookingId,
    turfName: review.turf.name,
    game: `${formatDay(review.booking.bookingDate)}, ${hourRange(review.booking.startHour)}`,
    review: { id: review.id, rating: review.rating, comment: review.comment },
  };
}

function ReviewCard({ review, onEdit }: { review: MyReview; onEdit: (target: ReviewTarget) => void }) {
  const remove = useDeleteReview();
  const [confirming, setConfirming] = useState(false);
  const isPresent = useIsPresent();

  const deleteReview = () =>
    remove.mutate(review.id, {
      onSuccess: () => toast.success("Review deleted"),
      onError: (error) => {
        setConfirming(false);
        toast.error(errorMessage(error));
      },
    });

  return (
    <motion.li {...rowMotion} inert={!isPresent} className="flex flex-col gap-4 rounded-3xl bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold [overflow-wrap:anywhere]">
            <Link href={`/turfs/${review.turf.slug}#reviews`} className="hover:underline hover:underline-offset-4">
              {review.turf.name}
            </Link>
          </h2>
          <p className="text-ink-soft">
            Played {formatDay(review.booking.bookingDate)}, {hourRange(review.booking.startHour)}
          </p>
        </div>
        <Stars rating={review.rating} />
      </div>

      <p className={cn("whitespace-pre-line [overflow-wrap:anywhere]", !review.comment && "text-ink-soft")}>
        {review.comment ?? "No words, just stars."}
      </p>

      <div className="flex flex-col gap-3 border-t-2 border-surface pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-soft">
          {confirming
            ? "Delete this review? The turf's rating changes straight away."
            : `Posted ${formatDate(review.createdAt)}`}
        </p>
        <div className="flex flex-wrap gap-2">
          {confirming ? (
            <>
              <Button variant="danger" onClick={deleteReview} disabled={remove.isPending}>
                {remove.isPending ? "Deleting..." : "Yes, delete"}
              </Button>
              <Button variant="ghost" onClick={() => setConfirming(false)}>
                Keep it
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => onEdit(toTarget(review))}>
                Edit
              </Button>
              <Button variant="ghostDanger" onClick={() => setConfirming(true)}>
                Delete
              </Button>
            </>
          )}
        </div>
      </div>
    </motion.li>
  );
}

export function MyReviews() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const pageParam = Number(searchParams.get("page"));
  const page = Number.isInteger(pageParam) && pageParam > 1 ? pageParam : 1;
  const { data, isPending, isError, error, refetch, isPlaceholderData } = useMyReviews(page);
  const [editing, setEditing] = useState<ReviewTarget | null>(null);

  return (
    <div className="flex flex-col gap-8">
      <DashboardHeading
        title="My reviews"
        description="What you said about the turfs you played at. Other players see these on the turf page."
      />

      {isPending ? (
        <div aria-busy="true" aria-label="Loading your reviews" className="flex flex-col gap-4">
          <Skeleton className="h-48 rounded-3xl" />
          <Skeleton className="h-48 rounded-3xl" />
        </div>
      ) : isError ? (
        <ErrorState message={errorMessage(error, "We couldn't load your reviews.")} onRetry={() => refetch()} />
      ) : data.reviews.length === 0 ? (
        data.meta.total > 0 ? (
          <EmptyState
            title="This page is empty"
            message={`You have ${data.meta.totalPages} pages of reviews.`}
            action={<ButtonLink href={pathname}>Go to the first page</ButtonLink>}
          />
        ) : (
          <EmptyState
            title="No reviews yet"
            message="After the owner marks a game as played, you can rate it from My bookings."
            action={<ButtonLink href="/dashboard/player/bookings">Go to my bookings</ButtonLink>}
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

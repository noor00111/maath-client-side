"use client";

import { keepPreviousData, useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { bookingKeys } from "@/features/bookings/useBookings";
import { turfKeys } from "@/features/turfs/useTurfs";
import * as reviewsApi from "./reviews.api";
import type { ReviewInput } from "./reviews.api";

export const reviewKeys = {
  all: ["reviews"] as const,
  turf: (turfId: string) => ["reviews", "turf", turfId] as const,
  latest: ["reviews", "latest"] as const,
  mine: (page: number) => ["reviews", "mine", page] as const,
};

export function useTurfReviews(turfId: string) {
  return useInfiniteQuery({
    queryKey: reviewKeys.turf(turfId),
    queryFn: ({ pageParam }) => reviewsApi.listTurfReviews(turfId, pageParam),
    initialPageParam: 1,
    getNextPageParam: (last) => (last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined),
  });
}

export function useLatestReviews() {
  return useQuery({ queryKey: reviewKeys.latest, queryFn: reviewsApi.listLatestReviews, staleTime: 5 * 60 * 1000 });
}

export function useMyReviews(page: number) {
  return useQuery({
    queryKey: reviewKeys.mine(page),
    queryFn: () => reviewsApi.listMyReviews(page),
    placeholderData: keepPreviousData,
  });
}

function useRefreshReviews() {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: reviewKeys.all }),
      queryClient.invalidateQueries({ queryKey: bookingKeys.all }),
      queryClient.invalidateQueries({ queryKey: turfKeys.all }),
    ]);
}

type SaveReview = {
  bookingId: string;
  reviewId: string | null;
  input: ReviewInput;
};

export function useSaveReview() {
  const refresh = useRefreshReviews();
  return useMutation({
    mutationFn: ({ bookingId, reviewId, input }: SaveReview) =>
      reviewId ? reviewsApi.updateReview(reviewId, input) : reviewsApi.createReview(bookingId, input),
    onSuccess: refresh,
  });
}

export function useDeleteReview() {
  const refresh = useRefreshReviews();
  return useMutation({ mutationFn: reviewsApi.deleteReview, onSuccess: refresh });
}

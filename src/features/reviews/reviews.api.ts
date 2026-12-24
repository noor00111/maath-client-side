import { api } from "@/lib/api";
import type { PageMeta } from "@/features/turfs/turf.types";
import type { LatestReview, MyReview, Review, TurfReview } from "./review.types";

type Envelope<T> = { success: true; data: T };
type Paged<T> = Envelope<T> & { meta: PageMeta };

export const TURF_PAGE_SIZE = 5;
export const MY_PAGE_SIZE = 10;

export type ReviewInput = {
  rating: number;
  comment: string;
};

export async function listTurfReviews(turfId: string, page: number) {
  const { data } = await api.get<Paged<TurfReview[]>>(`/reviews/turf/${encodeURIComponent(turfId)}`, {
    params: { page, limit: TURF_PAGE_SIZE },
  });
  return { reviews: data.data, meta: data.meta };
}

export async function listLatestReviews() {
  const { data } = await api.get<Envelope<LatestReview[]>>("/reviews/latest", { params: { limit: 4 } });
  return data.data;
}

export async function listMyReviews(page: number) {
  const { data } = await api.get<Paged<MyReview[]>>("/reviews/mine", { params: { page, limit: MY_PAGE_SIZE } });
  return { reviews: data.data, meta: data.meta };
}

export async function createReview(bookingId: string, input: ReviewInput) {
  const { data } = await api.post<Envelope<Review>>("/reviews", { bookingId, ...input });
  return data.data;
}

export async function updateReview(id: string, input: ReviewInput) {
  const { data } = await api.patch<Envelope<Review>>(`/reviews/${encodeURIComponent(id)}`, input);
  return data.data;
}

export async function deleteReview(id: string) {
  await api.delete(`/reviews/${encodeURIComponent(id)}`);
}

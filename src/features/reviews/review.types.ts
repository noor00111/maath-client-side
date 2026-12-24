export type Review = {
  id: string;
  turfId: string;
  playerId: string;
  bookingId: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ReviewSummary = Pick<Review, "id" | "rating" | "comment">;

type TurfInfo = { name: string; slug: string; area: string };

export type TurfReview = Review & { player: { name: string } };

export type LatestReview = Review & { player: { name: string }; turf: TurfInfo };

export type MyReview = Review & { turf: TurfInfo; booking: { bookingDate: string; startHour: number } };

export type ReviewTarget = {
  bookingId: string;
  turfName: string;
  game: string;
  review: ReviewSummary | null;
};

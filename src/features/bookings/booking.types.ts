import type { ReviewSummary } from "@/features/reviews/review.types";
import type { Sport } from "@/features/turfs/turf.types";

export type BookingStatus = "PENDING" | "PAID" | "APPROVED" | "COMPLETED" | "DECLINED" | "CANCELLED" | "EXPIRED";

export type PaymentStatus = "INITIATED" | "VALID" | "FAILED" | "CANCELLED";

export type PaymentSummary = {
  status: PaymentStatus;
  method: string | null;
  amount: number;
  paidAt: string | null;
};

export type OwnerAction = "APPROVED" | "DECLINED" | "COMPLETED";

export type Slot = {
  hour: number;
  status: "free" | "taken" | "past";
};

export type Booking = {
  id: string;
  turfId: string;
  playerId: string;
  bookingDate: string;
  startHour: number;
  amount: number;
  teamName: string | null;
  players: number | null;
  note: string | null;
  status: BookingStatus;
  holdExpiresAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type PlayerBooking = Booking & {
  turf: { id: string; slug: string; name: string; area: string; address: string; sports: Sport[]; images: string[] };
  payments: PaymentSummary[];
  review: ReviewSummary | null;
};

export type OwnerBooking = Booking & {
  turf: { id: string; slug: string; name: string; area: string };
  player: { name: string; email: string; phone: string | null };
  payments: PaymentSummary[];
};

export type OpenTonight = {
  date: string;
  turfs: {
    turf: { id: string; slug: string; name: string; area: string; pricePerHour: number };
    hours: number[];
  }[];
};

export type BookingDetails = {
  teamName: string;
  players: number | null;
  note: string;
};

export type NewBooking = BookingDetails & {
  turfId: string;
  date: string;
  startHour: number;
};

export type OwnerFilters = {
  status?: BookingStatus;
  page: number;
};

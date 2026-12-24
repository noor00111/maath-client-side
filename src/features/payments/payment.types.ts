import type { BookingStatus, PaymentStatus } from "@/features/bookings/booking.types";

export type AdminPayment = {
  id: string;
  bookingId: string;
  tranId: string;
  amount: number;
  currency: string;
  method: string | null;
  status: PaymentStatus;
  paidAt: string | null;
  createdAt: string;
  booking: {
    id: string;
    bookingDate: string;
    startHour: number;
    status: BookingStatus;
    turf: { name: string; slug: string };
  };
  player: { name: string; email: string };
};

export type PaymentFilters = {
  status?: PaymentStatus;
  refundDue: boolean;
  page: number;
};

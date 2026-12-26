import type { BookingStatus, PaymentStatus, PlayerBooking } from "@/features/bookings/booking.types";

const closed: BookingStatus[] = ["DECLINED", "CANCELLED", "EXPIRED"];

export const paymentStatuses: PaymentStatus[] = ["INITIATED", "VALID", "FAILED", "CANCELLED"];

export function latestPayment(booking: PlayerBooking) {
  return booking.payments[0] ?? null;
}

export function paidButLost(booking: PlayerBooking) {
  return booking.status === "EXPIRED" && latestPayment(booking)?.status === "VALID";
}

export function refundDue(paymentStatus: PaymentStatus, bookingStatus: BookingStatus) {
  return paymentStatus === "VALID" && closed.includes(bookingStatus);
}

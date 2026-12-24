import type { BookingStatus, PaymentStatus, PlayerBooking } from "@/features/bookings/booking.types";

const closed: BookingStatus[] = ["DECLINED", "CANCELLED", "EXPIRED"];

export const paymentStatusLabel: Record<PaymentStatus, string> = {
  INITIATED: "Started",
  VALID: "Paid",
  FAILED: "Failed",
  CANCELLED: "Cancelled",
};

export function latestPayment(booking: PlayerBooking) {
  return booking.payments[0] ?? null;
}

export function paidButLost(booking: PlayerBooking) {
  return booking.status === "EXPIRED" && latestPayment(booking)?.status === "VALID";
}

export function refundDue(paymentStatus: PaymentStatus, bookingStatus: BookingStatus) {
  return paymentStatus === "VALID" && closed.includes(bookingStatus);
}

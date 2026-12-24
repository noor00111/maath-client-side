import { PAGE_SIZE } from "@/features/bookings/bookings.api";
import type { PageMeta } from "@/features/turfs/turf.types";
import { api } from "@/lib/api";
import type { AdminPayment, PaymentFilters } from "./payment.types";

type Envelope<T> = { success: true; data: T };

export async function startPayment(bookingId: string) {
  const { data } = await api.post<Envelope<{ url: string }>>(`/payments/init/${encodeURIComponent(bookingId)}`);
  return data.data.url;
}

export async function listPayments({ status, refundDue, page }: PaymentFilters) {
  const { data } = await api.get<Envelope<AdminPayment[]> & { meta: PageMeta }>("/payments", {
    params: { status, refundDue: refundDue || undefined, page, limit: PAGE_SIZE },
  });
  return { payments: data.data, meta: data.meta };
}

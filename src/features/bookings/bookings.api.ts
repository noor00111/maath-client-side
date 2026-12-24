import { api } from "@/lib/api";
import type { PageMeta } from "@/features/turfs/turf.types";
import type {
  BookingDetails,
  NewBooking,
  OpenTonight,
  OwnerAction,
  OwnerBooking,
  OwnerFilters,
  PlayerBooking,
  Slot,
} from "./booking.types";

type Envelope<T> = { success: true; data: T };
type Paged<T> = Envelope<T> & { meta: PageMeta };

export const PAGE_SIZE = 10;

export async function getSlots(turfId: string, date: string) {
  const { data } = await api.get<Envelope<{ date: string; slots: Slot[] }>>("/bookings/slots", {
    params: { turfId, date },
  });
  return data.data.slots;
}

export async function getOpenTonight() {
  const { data } = await api.get<Envelope<OpenTonight>>("/bookings/tonight");
  return data.data;
}

export async function createBooking(booking: NewBooking) {
  const { data } = await api.post<Envelope<PlayerBooking>>("/bookings", booking);
  return data.data;
}

export async function listMyBookings(page: number) {
  const { data } = await api.get<Paged<PlayerBooking[]>>("/bookings/mine", { params: { page, limit: PAGE_SIZE } });
  return { bookings: data.data, meta: data.meta };
}

export async function getMyBooking(id: string) {
  const { data } = await api.get<Envelope<PlayerBooking>>(`/bookings/mine/${encodeURIComponent(id)}`);
  return data.data;
}

export async function updateBooking(id: string, details: BookingDetails) {
  const { data } = await api.patch<Envelope<PlayerBooking>>(`/bookings/${encodeURIComponent(id)}`, details);
  return data.data;
}

export async function cancelBooking(id: string) {
  const { data } = await api.delete<Envelope<PlayerBooking>>(`/bookings/${encodeURIComponent(id)}`);
  return data.data;
}

export async function listOwnerBookings({ status, page }: OwnerFilters) {
  const { data } = await api.get<Paged<OwnerBooking[]>>("/bookings/owner", {
    params: { status, page, limit: PAGE_SIZE },
  });
  return { bookings: data.data, meta: data.meta };
}

export async function listAllBookings({ status, page }: OwnerFilters) {
  const { data } = await api.get<Paged<OwnerBooking[]>>("/bookings", { params: { status, page, limit: PAGE_SIZE } });
  return { bookings: data.data, meta: data.meta };
}

export async function changeBookingStatus(id: string, status: OwnerAction) {
  const { data } = await api.patch<Envelope<OwnerBooking>>(`/bookings/${encodeURIComponent(id)}/status`, { status });
  return data.data;
}

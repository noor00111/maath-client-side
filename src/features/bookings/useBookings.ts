"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as bookingsApi from "./bookings.api";
import type { BookingDetails, OwnerAction, OwnerFilters } from "./booking.types";

export const bookingKeys = {
  all: ["bookings"] as const,
  slots: (turfId: string, date: string) => ["bookings", "slots", turfId, date] as const,
  tonight: ["bookings", "tonight"] as const,
  mine: (page: number) => ["bookings", "mine", page] as const,
  owner: (filters: OwnerFilters) => ["bookings", "owner", filters] as const,
};

export function useSlots(turfId: string, date: string | null) {
  return useQuery({
    queryKey: bookingKeys.slots(turfId, date ?? ""),
    queryFn: () => bookingsApi.getSlots(turfId, date as string),
    enabled: Boolean(date),
    placeholderData: keepPreviousData,
    staleTime: 30 * 1000,
  });
}

export function useOpenTonight() {
  return useQuery({ queryKey: bookingKeys.tonight, queryFn: bookingsApi.getOpenTonight, staleTime: 60 * 1000 });
}

export function useMyBookings(page: number) {
  return useQuery({
    queryKey: bookingKeys.mine(page),
    queryFn: () => bookingsApi.listMyBookings(page),
    placeholderData: keepPreviousData,
  });
}

export function useOwnerBookings(filters: OwnerFilters) {
  return useQuery({
    queryKey: bookingKeys.owner(filters),
    queryFn: () => bookingsApi.listOwnerBookings(filters),
    placeholderData: keepPreviousData,
  });
}

function useRefreshBookings() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: bookingKeys.all });
}

export function useCreateBooking() {
  const refresh = useRefreshBookings();
  return useMutation({ mutationFn: bookingsApi.createBooking, onSettled: refresh });
}

export function useUpdateBooking() {
  const refresh = useRefreshBookings();
  return useMutation({
    mutationFn: ({ id, details }: { id: string; details: BookingDetails }) => bookingsApi.updateBooking(id, details),
    onSuccess: refresh,
  });
}

export function useCancelBooking() {
  const refresh = useRefreshBookings();
  return useMutation({ mutationFn: bookingsApi.cancelBooking, onSettled: refresh });
}

export function useChangeBookingStatus() {
  const refresh = useRefreshBookings();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OwnerAction }) => bookingsApi.changeBookingStatus(id, status),
    onSettled: refresh,
  });
}

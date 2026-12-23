"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as turfsApi from "./turfs.api";
import type { TurfFilters } from "./turf.types";
import type { TurfPayload } from "./turf.validation";

export const turfKeys = {
  all: ["turfs"] as const,
  list: (filters: TurfFilters, limit?: number) => ["turfs", "list", filters, limit] as const,
  detail: (slug: string) => ["turfs", "detail", slug] as const,
  mine: ["turfs", "mine"] as const,
  mineOne: (id: string) => ["turfs", "mine", id] as const,
};

export function useTurfs(filters: TurfFilters, limit?: number) {
  return useQuery({
    queryKey: turfKeys.list(filters, limit),
    queryFn: () => turfsApi.listTurfs(filters, limit),
    placeholderData: keepPreviousData,
  });
}

export function useTurf(slug: string) {
  return useQuery({
    queryKey: turfKeys.detail(slug),
    queryFn: () => turfsApi.getTurf(slug),
  });
}

export function useMyTurfs() {
  return useQuery({ queryKey: turfKeys.mine, queryFn: turfsApi.listMyTurfs });
}

export function useMyTurf(id: string) {
  return useQuery({ queryKey: turfKeys.mineOne(id), queryFn: () => turfsApi.getMyTurf(id) });
}

function useRefreshTurfs() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: turfKeys.all });
}

export function useCreateTurf() {
  const refresh = useRefreshTurfs();
  return useMutation({ mutationFn: turfsApi.createTurf, onSuccess: refresh });
}

export function useUpdateTurf() {
  const refresh = useRefreshTurfs();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<TurfPayload> }) => turfsApi.updateTurf(id, payload),
    onSuccess: refresh,
  });
}

export function useDeleteTurf() {
  const refresh = useRefreshTurfs();
  return useMutation({ mutationFn: turfsApi.deleteTurf, onSuccess: refresh });
}

import { api } from "@/lib/api";
import { PAGE_SIZE } from "./turf.options";
import type { PageMeta, Turf, TurfCardData, TurfDetails, TurfFilters } from "./turf.types";
import type { TurfPayload } from "./turf.validation";

type Envelope<T> = { success: true; data: T };
type Paged<T> = Envelope<T> & { meta: PageMeta };

export async function listTurfs(filters: TurfFilters, limit = PAGE_SIZE) {
  const { data } = await api.get<Paged<TurfCardData[]>>("/turfs", { params: { ...filters, limit } });
  return { turfs: data.data, meta: data.meta };
}

export async function getTurf(slug: string) {
  const { data } = await api.get<Envelope<TurfDetails>>(`/turfs/${encodeURIComponent(slug)}`);
  return data.data;
}

export async function listMyTurfs() {
  const { data } = await api.get<Envelope<Turf[]>>("/turfs/mine");
  return data.data;
}

export async function getMyTurf(id: string) {
  const { data } = await api.get<Envelope<Turf>>(`/turfs/mine/${encodeURIComponent(id)}`);
  return data.data;
}

export async function createTurf(payload: TurfPayload) {
  const { data } = await api.post<Envelope<Turf>>("/turfs", payload);
  return data.data;
}

export async function updateTurf(id: string, payload: Partial<TurfPayload>) {
  const { data } = await api.patch<Envelope<Turf>>(`/turfs/${encodeURIComponent(id)}`, payload);
  return data.data;
}

export async function deleteTurf(id: string) {
  await api.delete(`/turfs/${encodeURIComponent(id)}`);
}

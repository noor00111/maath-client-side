import { api } from "@/lib/api";
import type { AdminStats, OwnerStats, PlayerStats } from "./stats.types";

type Envelope<T> = { success: true; data: T };

export async function getPlayerStats() {
  const { data } = await api.get<Envelope<PlayerStats>>("/stats/player");
  return data.data;
}

export async function getOwnerStats() {
  const { data } = await api.get<Envelope<OwnerStats>>("/stats/owner");
  return data.data;
}

export async function getAdminStats() {
  const { data } = await api.get<Envelope<AdminStats>>("/stats/admin");
  return data.data;
}

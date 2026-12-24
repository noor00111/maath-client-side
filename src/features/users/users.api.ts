import type { Role } from "@/features/auth/auth.types";
import type { PageMeta } from "@/features/turfs/turf.types";
import { api } from "@/lib/api";
import type { AdminUser, UserFilters, UserStatus } from "./user.types";

type Envelope<T> = { success: true; data: T };

export const PAGE_SIZE = 12;

export async function listUsers({ search, role, status, page }: UserFilters) {
  const { data } = await api.get<Envelope<AdminUser[]> & { meta: PageMeta }>("/users", {
    params: { search, role, status, page, limit: PAGE_SIZE },
  });
  return { users: data.data, meta: data.meta };
}

export async function changeRole(id: string, role: Role) {
  const { data } = await api.patch<Envelope<AdminUser>>(`/users/${encodeURIComponent(id)}/role`, { role });
  return data.data;
}

export async function changeStatus(id: string, status: UserStatus) {
  const { data } = await api.patch<Envelope<AdminUser>>(`/users/${encodeURIComponent(id)}/status`, { status });
  return data.data;
}

import type { Role, User } from "@/features/auth/auth.types";

export type UserStatus = User["status"];

export type AdminUser = User & {
  _count: { turfs: number; bookings: number };
};

export type UserFilters = {
  search?: string;
  role?: Role;
  status?: UserStatus;
  page: number;
};

"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Role } from "@/features/auth/auth.types";
import * as usersApi from "./users.api";
import type { UserFilters, UserStatus } from "./user.types";

export function useUsers(filters: UserFilters) {
  return useQuery({
    queryKey: ["users", filters],
    queryFn: () => usersApi.listUsers(filters),
    placeholderData: keepPreviousData,
  });
}

function useRefreshAfterChange() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: ["users"] });
    queryClient.invalidateQueries({ queryKey: ["stats"] });
  };
}

export function useChangeRole() {
  const refresh = useRefreshAfterChange();
  return useMutation({
    mutationFn: ({ id, role }: { id: string; role: Role }) => usersApi.changeRole(id, role),
    onSettled: refresh,
  });
}

export function useChangeStatus() {
  const refresh = useRefreshAfterChange();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: UserStatus }) => usersApi.changeStatus(id, status),
    onSettled: refresh,
  });
}

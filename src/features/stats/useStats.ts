"use client";

import { useQuery } from "@tanstack/react-query";
import * as statsApi from "./stats.api";

export function usePlayerStats() {
  return useQuery({ queryKey: ["stats", "player"], queryFn: statsApi.getPlayerStats });
}

export function useOwnerStats() {
  return useQuery({ queryKey: ["stats", "owner"], queryFn: statsApi.getOwnerStats });
}

export function useAdminStats() {
  return useQuery({ queryKey: ["stats", "admin"], queryFn: statsApi.getAdminStats });
}

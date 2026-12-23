import type { Role } from "./auth.types";

export const dashboardHome: Record<Role, string> = {
  PLAYER: "/dashboard/player",
  OWNER: "/dashboard/owner",
  ADMIN: "/dashboard/admin",
};

export function safeRedirect(path: string | null | undefined) {
  if (!path || !path.startsWith("/") || path.startsWith("//") || path.startsWith("/\\")) return null;
  return path;
}

export function redirectFromUrl() {
  return safeRedirect(new URLSearchParams(window.location.search).get("redirect"));
}

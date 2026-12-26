"use client";

import { usePathname } from "next/navigation";
import { languages } from "./config";

export function useAppPath() {
  const pathname = usePathname();
  const prefix = languages
    .map((lang) => `/${lang}`)
    .find((path) => pathname === path || pathname.startsWith(`${path}/`));
  return prefix ? pathname.slice(prefix.length) || "/" : pathname;
}

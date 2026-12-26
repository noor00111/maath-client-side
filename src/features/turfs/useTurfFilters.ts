"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { useAppPath } from "@/i18n/useAppPath";
import { AREAS, SORTS, SPORTS } from "./turf.options";
import type { TurfFilters } from "./turf.types";

type FilterKey = Exclude<keyof TurfFilters, "page">;

const filterKeys: FilterKey[] = ["search", "sport", "area", "minPrice", "maxPrice", "lights", "sort"];

function wholeNumber(value: string | null) {
  return value && /^\d{1,6}$/.test(value) ? Number(value) : undefined;
}

export function readFilters(params: URLSearchParams): TurfFilters {
  const sport = params.get("sport");
  const area = params.get("area");
  const sort = params.get("sort");
  const lights = params.get("lights");
  const page = wholeNumber(params.get("page"));

  return {
    search: params.get("search")?.trim().slice(0, 100) || undefined,
    sport: SPORTS.find((option) => option === sport),
    area: area && AREAS.includes(area) ? area : undefined,
    minPrice: wholeNumber(params.get("minPrice")),
    maxPrice: wholeNumber(params.get("maxPrice")),
    lights: lights === "true" ? true : lights === "false" ? false : undefined,
    sort: SORTS.find((option) => option === sort) ?? "newest",
    page: page && page > 0 ? page : 1,
  };
}

export function countActive(filters: TurfFilters) {
  return [filters.sport, filters.area, filters.minPrice, filters.maxPrice, filters.lights].filter(
    (value) => value !== undefined,
  ).length;
}

export function useTurfFilters() {
  const searchParams = useSearchParams();
  const pathname = useAppPath();
  const router = useRouter();

  const filters = useMemo(() => readFilters(new URLSearchParams(searchParams.toString())), [searchParams]);

  const go = useCallback(
    (next: URLSearchParams, replace: boolean) => {
      const query = next.toString();
      const href = query ? `${pathname}?${query}` : pathname;
      if (replace) router.replace(href, { scroll: false });
      else router.push(href, { scroll: false });
    },
    [pathname, router],
  );

  const setFilters = useCallback(
    (changes: Partial<Omit<TurfFilters, "page">>, { replace = false } = {}) => {
      const next = new URLSearchParams(searchParams.toString());
      for (const key of Object.keys(changes) as FilterKey[]) {
        const value = changes[key];
        if (value === undefined || value === "" || (key === "sort" && value === "newest")) next.delete(key);
        else next.set(key, String(value));
      }
      next.delete("page");
      go(next, replace);
    },
    [searchParams, go],
  );

  const clearFilters = useCallback(() => {
    const next = new URLSearchParams(searchParams.toString());
    for (const key of filterKeys) next.delete(key);
    next.delete("page");
    go(next, false);
  }, [searchParams, go]);

  const pageHref = useCallback(
    (page: number) => {
      const next = new URLSearchParams(searchParams.toString());
      if (page <= 1) next.delete("page");
      else next.set("page", String(page));
      const query = next.toString();
      return query ? `${pathname}?${query}` : pathname;
    },
    [searchParams, pathname],
  );

  return { filters, setFilters, clearFilters, pageHref };
}

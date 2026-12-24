"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import { formatDay, isDateText } from "@/lib/dates";
import { formatHour, formatTaka } from "@/lib/format";
import { PAGE_SIZE, SORTS, sportLabel } from "../turf.options";
import type { TurfFilters as Filters } from "../turf.types";
import { countActive, useTurfFilters } from "../useTurfFilters";
import { useTurfs } from "../useTurfs";
import { Pagination } from "@/components/ui/Pagination";
import { SearchField } from "@/components/ui/SearchField";
import { TurfCard, TurfCardSkeleton } from "./TurfCard";
import { TurfFilters } from "./TurfFilters";

type Change = Partial<Omit<Filters, "page">>;

function activeChips(filters: Filters): { label: string; change: Change }[] {
  const chips: { label: string; change: Change }[] = [];
  if (filters.search) chips.push({ label: `“${filters.search}”`, change: { search: undefined } });
  if (filters.sport) chips.push({ label: sportLabel[filters.sport], change: { sport: undefined } });
  if (filters.area) chips.push({ label: filters.area, change: { area: undefined } });
  if (filters.minPrice !== undefined) chips.push({ label: `From ${formatTaka(filters.minPrice)}`, change: { minPrice: undefined } });
  if (filters.maxPrice !== undefined) chips.push({ label: `Up to ${formatTaka(filters.maxPrice)}`, change: { maxPrice: undefined } });
  if (filters.lights !== undefined) {
    chips.push({ label: filters.lights ? "With lights" : "No lights", change: { lights: undefined } });
  }
  return chips;
}

function countLabel(total: number, page: number) {
  if (total === 0) return "No turfs found";
  const first = (page - 1) * PAGE_SIZE + 1;
  const last = Math.min(page * PAGE_SIZE, total);
  const noun = total === 1 ? "turf" : "turfs";
  return total <= PAGE_SIZE ? `${total} ${noun}` : `${first}–${last} of ${total} ${noun}`;
}

function readWanted(params: URLSearchParams) {
  const date = params.get("date");
  const hour = params.get("hour");
  const wanted = new URLSearchParams();
  if (isDateText(date)) wanted.set("date", date);
  if (hour && /^\d{1,2}$/.test(hour) && Number(hour) <= 23) wanted.set("hour", hour);
  return wanted;
}

function wantedLabel(wanted: URLSearchParams) {
  const hour = wanted.get("hour");
  const date = wanted.get("date");
  if (!hour) return null;
  return `Open a turf to check ${formatHour(Number(hour))}${date ? ` on ${formatDay(date)}` : ""}.`;
}

export function TurfBrowser() {
  const searchParams = useSearchParams();
  const { filters, setFilters, clearFilters, pageHref } = useTurfFilters();
  const { data, isPending, isError, error, isPlaceholderData, isFetching, refetch } = useTurfs(filters);
  const [showFilters, setShowFilters] = useState(false);

  const commitSearch = useCallback((search: string) => setFilters({ search }, { replace: true }), [setFilters]);

  const wanted = readWanted(new URLSearchParams(searchParams.toString()));
  const wantedQuery = wanted.toString();
  const wantedHint = wantedLabel(wanted);
  const chips = activeChips(filters);
  const active = countActive(filters);
  const updating = isFetching && isPlaceholderData;

  return (
    <div className="shell pt-10 pb-20 md:pt-14">
      <div className="flex flex-col gap-3">
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02] font-bold tracking-[-0.025em]">
          Find a turf
        </h1>
        <p className="max-w-xl text-lg text-ink-soft">
          Every turf and court on Maath. Narrow it down by sport, area, price and lights.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchField
          value={filters.search ?? ""}
          onCommit={commitSearch}
          label="Search turfs"
          placeholder="Search by name, area or road"
        />
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="h-14 shrink-0 px-6 lg:hidden"
            aria-expanded={showFilters}
            aria-controls="turf-filters"
            onClick={() => setShowFilters((open) => !open)}
          >
            Filters{active > 0 && ` (${active})`}
          </Button>
          <label className="sr-only" htmlFor="turf-sort">
            Sort turfs
          </label>
          <div className="relative min-w-0 flex-1 sm:flex-none">
            <select
              id="turf-sort"
              value={filters.sort}
              onChange={(event) => setFilters({ sort: event.target.value as Filters["sort"] })}
              className="h-14 w-full appearance-none rounded-full border-2 border-line bg-white pr-11 pl-5 font-semibold focus:border-ink sm:w-56"
            >
              {SORTS.map((sort) => (
                <option key={sort.value} value={sort.value}>
                  {sort.label}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="pointer-events-none absolute top-1/2 right-5 size-4 -translate-y-1/2"
            >
              <path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
        <aside
          id="turf-filters"
          aria-label="Filters"
          className={cn("rounded-3xl bg-surface p-6 lg:sticky lg:top-24 lg:block lg:self-start", !showFilters && "hidden")}
        >
          <TurfFilters filters={filters} onChange={setFilters} />
        </aside>

        <section aria-labelledby="results-count" aria-busy={isPending || updating} className="min-w-0">
          <div className="flex min-h-10 flex-wrap items-center gap-x-4 gap-y-3">
            <p id="results-count" aria-live="polite" className="font-semibold">
              {data ? countLabel(data.meta.total, filters.page) : "Loading turfs…"}
            </p>
            {wantedHint && <p className="text-ink-soft">{wantedHint}</p>}
            {chips.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label="Active filters">
                {chips.map((chip) => (
                  <li key={chip.label}>
                    <button
                      type="button"
                      onClick={() => setFilters(chip.change)}
                      aria-label={`Remove ${chip.label}`}
                      className="inline-flex h-9 items-center gap-2 rounded-full bg-lime px-3.5 text-sm font-semibold hover:bg-lime-deep"
                    >
                      {chip.label}
                      <svg aria-hidden="true" viewBox="0 0 12 12" className="size-2.5">
                        <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.8" />
                      </svg>
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="h-9 px-2 text-sm font-semibold underline underline-offset-4 hover:text-ink-soft"
                  >
                    Clear all
                  </button>
                </li>
              </ul>
            )}
          </div>

          <div className="mt-6">
            {isPending ? (
              <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }, (_, index) => (
                  <TurfCardSkeleton key={index} />
                ))}
              </div>
            ) : isError && !data ? (
              <ErrorState message={errorMessage(error, "We couldn't load turfs.")} onRetry={() => refetch()} />
            ) : data.turfs.length === 0 ? (
              data.meta.total > 0 ? (
                <EmptyState
                  title="This page is empty"
                  message={`There are only ${data.meta.totalPages} pages of results.`}
                  action={<Pagination page={filters.page} totalPages={data.meta.totalPages} hrefFor={pageHref} />}
                />
              ) : (
                <EmptyState
                  title="No turfs match"
                  message="Try another area, a wider price range or fewer filters."
                  action={
                    chips.length > 0 && (
                      <Button variant="outline" onClick={clearFilters}>
                        Clear all filters
                      </Button>
                    )
                  }
                />
              )
            ) : (
              <div className="flex flex-col gap-12">
                {isError && (
                  <p role="alert" className="rounded-2xl bg-surface px-4 py-3 text-danger">
                    {errorMessage(error, "We couldn't update the list.")} Showing the last results.
                  </p>
                )}
                <ul
                  className={cn(
                    "grid gap-x-5 gap-y-10 transition-opacity sm:grid-cols-2 xl:grid-cols-3",
                    updating && "opacity-60",
                  )}
                >
                  {data.turfs.map((turf, index) => (
                    <li key={turf.id} className="flex">
                      <TurfCard
                        turf={turf}
                        priority={index < 3}
                        query={wantedQuery}
                        sizes="(min-width: 1280px) 25vw, (min-width: 640px) 40vw, 100vw"
                      />
                    </li>
                  ))}
                </ul>
                <Pagination page={filters.page} totalPages={data.meta.totalPages} hrefFor={pageHref} />
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

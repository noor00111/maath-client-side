"use client";

import { useCallback, useId } from "react";
import { Select } from "@/components/ui/Select";
import { AREAS, SPORTS } from "../turf.options";
import type { TurfFilters as Filters } from "../turf.types";
import { useDebouncedField } from "@/lib/useDebouncedField";
import { Pill } from "./Pill";

type TurfFiltersProps = {
  filters: Filters;
  onChange: (changes: Partial<Omit<Filters, "page">>, options?: { replace?: boolean }) => void;
};

const lightOptions = [
  { label: "Any", value: undefined },
  { label: "With lights", value: true },
  { label: "No lights", value: false },
] as const;

function toPrice(text: string) {
  return /^\d{1,6}$/.test(text) ? Number(text) : undefined;
}

function PriceField({ label, text, onText }: { label: string; text: string; onText: (text: string) => void }) {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-sm text-ink-soft">
        {label}
      </label>
      <div className="flex h-12 items-center gap-1 rounded-2xl border-2 border-line bg-white px-3 focus-within:border-ink">
        <span aria-hidden="true" className="text-ink-soft">
          ৳
        </span>
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          value={text}
          onChange={(event) => onText(event.target.value.replace(/\D/g, "").slice(0, 6))}
          className="w-full min-w-0 bg-transparent text-base outline-none"
        />
      </div>
    </div>
  );
}

export function TurfFilters({ filters, onChange }: TurfFiltersProps) {
  const commitMin = useCallback(
    (text: string) => {
      const minPrice = toPrice(text);
      if (minPrice === undefined || filters.maxPrice === undefined || minPrice <= filters.maxPrice) {
        onChange({ minPrice }, { replace: true });
      }
    },
    [filters.maxPrice, onChange],
  );

  const commitMax = useCallback(
    (text: string) => {
      const maxPrice = toPrice(text);
      if (maxPrice === undefined || filters.minPrice === undefined || filters.minPrice <= maxPrice) {
        onChange({ maxPrice }, { replace: true });
      }
    },
    [filters.minPrice, onChange],
  );

  const [minText, setMinText] = useDebouncedField(filters.minPrice?.toString() ?? "", commitMin, 500);
  const [maxText, setMaxText] = useDebouncedField(filters.maxPrice?.toString() ?? "", commitMax, 500);

  const min = toPrice(minText);
  const max = toPrice(maxText);
  const priceError = min !== undefined && max !== undefined && min > max;

  return (
    <div className="flex flex-col gap-7">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-semibold">Sport</legend>
        <div className="flex flex-wrap gap-2">
          <Pill pressed={!filters.sport} onClick={() => onChange({ sport: undefined })}>
            All sports
          </Pill>
          {SPORTS.map((sport) => (
            <Pill
              key={sport.value}
              pressed={filters.sport === sport.value}
              onClick={() => onChange({ sport: filters.sport === sport.value ? undefined : sport.value })}
            >
              {sport.label}
            </Pill>
          ))}
        </div>
      </fieldset>

      <Select
        label="Area"
        value={filters.area ?? ""}
        onChange={(event) => onChange({ area: event.target.value || undefined })}
        options={[{ value: "", label: "All areas" }, ...AREAS.map((area) => ({ value: area, label: area }))]}
      />

      <fieldset>
        <legend className="mb-3 text-sm font-semibold">Price per hour</legend>
        <div className="grid grid-cols-2 gap-3">
          <PriceField label="From" text={minText} onText={setMinText} />
          <PriceField label="To" text={maxText} onText={setMaxText} />
        </div>
        {priceError && (
          <p role="alert" className="mt-2 text-sm text-danger">
            The first price should be lower than the second.
          </p>
        )}
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold">Night lights</legend>
        <div className="flex flex-wrap gap-2">
          {lightOptions.map((option) => (
            <Pill
              key={option.label}
              pressed={filters.lights === option.value}
              onClick={() => onChange({ lights: option.value })}
            >
              {option.label}
            </Pill>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

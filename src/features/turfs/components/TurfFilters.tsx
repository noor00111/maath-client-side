"use client";

import { useCallback, useId } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { Select } from "@/components/ui/Select";
import { AREAS, SPORTS } from "../turf.options";
import type { TurfFilters as Filters } from "../turf.types";
import { useDebouncedField } from "@/lib/useDebouncedField";
import { Pill } from "./Pill";

type TurfFiltersProps = {
  filters: Filters;
  onChange: (changes: Partial<Omit<Filters, "page">>, options?: { replace?: boolean }) => void;
};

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
      <div className="flex h-12 items-center gap-1 rounded-xl border border-line bg-white px-3 focus-within:border-pitch">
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
  const { t } = useI18n();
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
  const lightOptions = [
    { label: t.turfs.any, value: undefined },
    { label: t.turfs.withLights, value: true },
    { label: t.turfs.noLights, value: false },
  ];
  const priceError = min !== undefined && max !== undefined && min > max;

  return (
    <div className="flex flex-col gap-7">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-semibold">{t.turfs.sport}</legend>
        <div className="flex flex-wrap gap-2">
          <Pill pressed={!filters.sport} onClick={() => onChange({ sport: undefined })}>
            {t.turfs.allSports}
          </Pill>
          {SPORTS.map((sport) => (
            <Pill
              key={sport}
              pressed={filters.sport === sport}
              onClick={() => onChange({ sport: filters.sport === sport ? undefined : sport })}
            >
              {t.sports[sport]}
            </Pill>
          ))}
        </div>
      </fieldset>

      <Select
        label={t.turfs.area}
        value={filters.area ?? ""}
        onChange={(event) => onChange({ area: event.target.value || undefined })}
        options={[
          { value: "", label: t.turfs.allAreas },
          ...AREAS.map((area) => ({ value: area, label: t.areas[area] })),
        ]}
      />

      <fieldset>
        <legend className="mb-3 text-sm font-semibold">{t.turfs.pricePerHour}</legend>
        <div className="grid grid-cols-2 gap-3">
          <PriceField label={t.turfs.from} text={minText} onText={setMinText} />
          <PriceField label={t.turfs.to} text={maxText} onText={setMaxText} />
        </div>
        {priceError && (
          <p role="alert" className="mt-2 text-sm text-danger">
            {t.turfs.priceError}
          </p>
        )}
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold">{t.turfs.nightLights}</legend>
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

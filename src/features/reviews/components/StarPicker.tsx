"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { StarIcon } from "./Stars";

const STARS = [1, 2, 3, 4, 5];

type StarPickerProps = {
  name: string;
  value: number;
  onChange: (rating: number) => void;
  error?: string;
};

export function StarPicker({ name, value, onChange, error }: StarPickerProps) {
  const { t, count, known } = useI18n();
  const [hovered, setHovered] = useState(0);
  const shown = hovered || value;
  const { words } = t.reviews;

  return (
    <fieldset className="flex flex-col gap-2" aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-1.5 text-sm font-semibold">{t.reviews.rating}</legend>
      <div className="flex items-center gap-3">
        <div className="flex" onMouseLeave={() => setHovered(0)}>
          {STARS.map((star) => (
            <label
              key={star}
              onMouseEnter={() => setHovered(star)}
              className="cursor-pointer rounded-full p-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-pitch"
            >
              <input
                type="radio"
                name={name}
                value={star}
                checked={value === star}
                onChange={() => onChange(star)}
                className="sr-only"
              />
              <StarIcon filled={star <= shown} className="size-8 transition-colors" />
              <span className="sr-only">
                {count("star", star)}, {words[star]}
              </span>
            </label>
          ))}
        </div>
        <span aria-hidden="true" className="font-semibold text-ink-soft">
          {words[shown]}
        </span>
      </div>
      {error && (
        <p id={`${name}-error`} className="text-sm text-danger">
          {known(error)}
        </p>
      )}
    </fieldset>
  );
}

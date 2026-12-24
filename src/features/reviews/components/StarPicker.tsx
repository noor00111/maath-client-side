"use client";

import { useState } from "react";
import { StarIcon } from "./Stars";

const words = ["", "Poor", "Not great", "Okay", "Good", "Great"];
const STARS = [1, 2, 3, 4, 5];

type StarPickerProps = {
  name: string;
  value: number;
  onChange: (rating: number) => void;
  error?: string;
};

export function StarPicker({ name, value, onChange, error }: StarPickerProps) {
  const [hovered, setHovered] = useState(0);
  const shown = hovered || value;

  return (
    <fieldset className="flex flex-col gap-2" aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-1.5 text-sm font-semibold">Your rating</legend>
      <div className="flex items-center gap-3">
        <div className="flex" onMouseLeave={() => setHovered(0)}>
          {STARS.map((star) => (
            <label
              key={star}
              onMouseEnter={() => setHovered(star)}
              className="cursor-pointer rounded-full p-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ink"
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
                {star} {star === 1 ? "star" : "stars"}, {words[star]}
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
          {error}
        </p>
      )}
    </fieldset>
  );
}

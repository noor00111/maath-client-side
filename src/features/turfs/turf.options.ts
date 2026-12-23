import { formatHour } from "@/lib/format";
import type { Sport, TurfSort } from "./turf.types";

export const SPORTS: { value: Sport; label: string }[] = [
  { value: "football", label: "Football" },
  { value: "cricket", label: "Cricket" },
  { value: "badminton", label: "Badminton" },
  { value: "basketball", label: "Basketball" },
];

export const AREAS = [
  "Badda",
  "Banani",
  "Bashundhara",
  "Dhanmondi",
  "Gulshan",
  "Mirpur",
  "Mohakhali",
  "Mohammadpur",
  "Motijheel",
  "Uttara",
];

export const SORTS: { value: TurfSort; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

export const PAGE_SIZE = 9;

export const sportLabel = Object.fromEntries(SPORTS.map((sport) => [sport.value, sport.label])) as Record<Sport, string>;

export function closingLabel(hour: number) {
  return hour === 24 ? "Midnight" : formatHour(hour);
}

export const openHourOptions = Array.from({ length: 24 }, (_, hour) => ({ value: String(hour), label: formatHour(hour) }));

export const closeHourOptions = Array.from({ length: 24 }, (_, index) => ({
  value: String(index + 1),
  label: closingLabel(index + 1),
}));

import { AREAS } from "@/features/turfs/turf.options";
import type { Sport } from "@/features/turfs/turf.types";
import { photos, type Photo } from "@/lib/photos";

export const sports: { value: Sport; label: string; note: string; photo: Photo }[] = [
  { value: "football", label: "Football", note: "5 to 7-a-side turfs", photo: photos.football },
  { value: "cricket", label: "Cricket", note: "Box cricket and nets", photo: photos.cricket },
  { value: "badminton", label: "Badminton", note: "Indoor courts", photo: photos.badminton },
  { value: "basketball", label: "Basketball", note: "Full and half courts", photo: photos.basketball },
];

export const areas = AREAS;

export const sampleTurfs = [
  { slug: "banyan-arena", name: "Banyan Arena", area: "Dhanmondi", pricePerHour: 2000 },
  { slug: "long-room-nets", name: "Long Room Nets", area: "Mirpur", pricePerHour: 1800 },
  { slug: "shuttle-house", name: "Shuttle House", area: "Uttara", pricePerHour: 800 },
  { slug: "rooftop-six", name: "Rooftop Six", area: "Gulshan", pricePerHour: 2500 },
];

export const sampleOpenSlots: { slug: string; hours: number[] }[] = [
  { slug: "banyan-arena", hours: [19, 21, 22] },
  { slug: "rooftop-six", hours: [20, 22] },
  { slug: "long-room-nets", hours: [18, 19] },
  { slug: "shuttle-house", hours: [19, 20, 21, 22] },
];

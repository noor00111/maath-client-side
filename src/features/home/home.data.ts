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

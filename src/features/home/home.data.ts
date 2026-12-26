import type { Sport } from "@/features/turfs/turf.types";
import { photos, type Photo } from "@/lib/photos";

export const sportPhotos: { sport: Sport; photo: Photo }[] = [
  { sport: "football", photo: photos.football },
  { sport: "cricket", photo: photos.cricket },
  { sport: "badminton", photo: photos.badminton },
  { sport: "basketball", photo: photos.basketball },
];

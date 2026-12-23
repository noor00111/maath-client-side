import type { Sport, TurfSummary } from "@/features/turfs/turf.types";
import { photos, type Photo } from "@/lib/photos";

export const sports: { value: Sport; label: string; note: string; photo: Photo }[] = [
  { value: "football", label: "Football", note: "5 to 7-a-side turfs", photo: photos.football },
  { value: "cricket", label: "Cricket", note: "Box cricket and nets", photo: photos.cricket },
  { value: "badminton", label: "Badminton", note: "Indoor courts", photo: photos.badminton },
  { value: "basketball", label: "Basketball", note: "Full and half courts", photo: photos.basketball },
];

export const areas = ["Dhanmondi", "Gulshan", "Banani", "Mirpur", "Uttara", "Mohammadpur", "Bashundhara"];

export const sampleTurfs: TurfSummary[] = [
  {
    slug: "banyan-arena",
    image: photos.banyanArena.image,
    imageAlt: photos.banyanArena.alt,
    name: "Banyan Arena",
    area: "Dhanmondi",
    address: "Road 27",
    sports: ["football"],
    surface: "Artificial grass",
    size: "5-a-side",
    hasLights: true,
    pricePerHour: 2000,
  },
  {
    slug: "long-room-nets",
    image: photos.longRoomNets.image,
    imageAlt: photos.longRoomNets.alt,
    name: "Long Room Nets",
    area: "Mirpur",
    address: "Section 10",
    sports: ["cricket"],
    surface: "Matting pitch",
    size: "Box cricket",
    hasLights: true,
    pricePerHour: 1800,
  },
  {
    slug: "shuttle-house",
    image: photos.shuttleHouse.image,
    imageAlt: photos.shuttleHouse.alt,
    name: "Shuttle House",
    area: "Uttara",
    address: "Sector 7",
    sports: ["badminton"],
    surface: "Wooden floor",
    size: "2 courts",
    hasLights: true,
    pricePerHour: 800,
  },
  {
    slug: "rooftop-six",
    image: photos.rooftopSix.image,
    imageAlt: photos.rooftopSix.alt,
    name: "Rooftop Six",
    area: "Gulshan",
    address: "Gulshan 2",
    sports: ["football"],
    surface: "Artificial grass",
    size: "6-a-side",
    hasLights: true,
    pricePerHour: 2500,
  },
];

export const sampleOpenSlots: { slug: string; hours: number[] }[] = [
  { slug: "banyan-arena", hours: [19, 21, 22] },
  { slug: "rooftop-six", hours: [20, 22] },
  { slug: "long-room-nets", hours: [18, 19] },
  { slug: "shuttle-house", hours: [19, 20, 21, 22] },
];

import type { StaticImageData } from "next/image";

export type Sport = "football" | "cricket" | "badminton" | "basketball";

export type TurfSummary = {
  slug: string;
  name: string;
  area: string;
  address: string;
  sports: Sport[];
  surface: string;
  size: string;
  hasLights: boolean;
  pricePerHour: number;
  image?: StaticImageData | string;
  imageAlt?: string;
  ratingAvg?: number;
  reviewCount?: number;
};

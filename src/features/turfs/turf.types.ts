export type Sport = "football" | "cricket" | "badminton" | "basketball";

export type TurfSort = "newest" | "price_asc" | "price_desc" | "rating";

export type TurfCardData = {
  id: string;
  slug: string;
  name: string;
  area: string;
  address: string;
  sports: Sport[];
  surface: string | null;
  size: string | null;
  pricePerHour: number;
  hasLights: boolean;
  images: string[];
  ratingAvg: number;
  reviewCount: number;
};

export type Turf = TurfCardData & {
  ownerId: string;
  description: string | null;
  descriptionBn: string | null;
  openHour: number;
  closeHour: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TurfDetails = Turf & {
  owner: { name: string };
};

export type TurfFilters = {
  search?: string;
  sport?: Sport;
  area?: string;
  minPrice?: number;
  maxPrice?: number;
  lights?: boolean;
  sort: TurfSort;
  page: number;
};

export type PageMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

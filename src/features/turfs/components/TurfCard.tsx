import Link from "next/link";
import { Chip } from "@/components/ui/Chip";
import { RatingSummary } from "@/features/reviews/components/Stars";
import { formatTaka } from "@/lib/format";
import { sportLabel } from "../turf.options";
import type { TurfCardData } from "../turf.types";
import { TurfImage } from "./TurfImage";

type TurfCardProps = {
  turf: TurfCardData;
  sizes?: string;
  priority?: boolean;
  query?: string;
};

export function TurfCard({
  turf,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority,
  query,
}: TurfCardProps) {
  const details = [turf.surface, turf.size, turf.hasLights ? "Night lights" : null].filter(Boolean);

  return (
    <article className="group relative flex w-full min-w-0 flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface">
        <TurfImage
          src={turf.images[0]}
          alt={`${turf.name} in ${turf.area}`}
          sport={turf.sports[0] ?? "football"}
          sizes={sizes}
          priority={priority}
          className="transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
        <p className="absolute top-3 right-3 rounded-full bg-white px-3 py-1 text-sm font-semibold shadow-sm">
          {formatTaka(turf.pricePerHour)}
          <span className="font-normal text-ink-soft">/hr</span>
        </p>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-1 pt-4">
        <h3 className="text-xl font-semibold [overflow-wrap:anywhere]">
          <Link href={`/turfs/${turf.slug}${query ? `?${query}` : ""}`} className="after:absolute after:inset-0">
            {turf.name}
          </Link>
        </h3>
        <p className="text-ink-soft">
          {turf.sports.map((sport) => sportLabel[sport]).join(", ")} · {turf.area}, {turf.address}
        </p>
        {turf.reviewCount > 0 && (
          <p className="text-sm">
            <RatingSummary ratingAvg={turf.ratingAvg} reviewCount={turf.reviewCount} />
          </p>
        )}
        {details.length > 0 && (
          <ul className="mt-1 flex flex-wrap gap-2" aria-label="Details">
            {details.map((detail) => (
              <li key={detail}>
                <Chip>{detail}</Chip>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function TurfCardSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col">
      <div className="aspect-[4/3] animate-pulse rounded-3xl bg-line" />
      <div className="mt-4 h-6 w-2/3 animate-pulse rounded-full bg-line" />
      <div className="mt-3 h-4 w-1/2 animate-pulse rounded-full bg-line" />
      <div className="mt-3 flex gap-2">
        <div className="h-7 w-24 animate-pulse rounded-full bg-line" />
        <div className="h-7 w-16 animate-pulse rounded-full bg-line" />
      </div>
    </div>
  );
}

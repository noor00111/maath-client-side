"use client";

import Link from "next/link";
import { Chip } from "@/components/ui/Chip";
import { RatingSummary } from "@/features/reviews/components/Stars";
import { useI18n } from "@/i18n/LanguageProvider";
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
  const { t, f, known } = useI18n();
  const area = t.areas[turf.area] ?? turf.area;
  const details = [
    turf.surface && known(turf.surface),
    turf.size && known(turf.size),
    turf.hasLights ? t.turfs.nightLights : null,
  ].filter(Boolean);

  return (
    <article className="card group relative flex w-full min-w-0 flex-col overflow-hidden transition-[border-color,box-shadow] hover:border-pitch hover:shadow-float has-focus-visible:border-pitch">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        <TurfImage
          src={turf.images[0]}
          alt={t.turfs.inArea(turf.name, area)}
          sport={turf.sports[0] ?? "football"}
          sizes={sizes}
          priority={priority}
          className="transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-sm font-medium text-pitch">{turf.sports.map((sport) => t.sports[sport]).join(", ")}</p>
        <h3 className="title-sm">
          <Link href={`/turfs/${turf.slug}${query ? `?${query}` : ""}`} className="after:absolute after:inset-0">
            {turf.name}
          </Link>
        </h3>
        <p className="text-ink-soft">
          {area}, {turf.address}
        </p>
        {details.length > 0 && (
          <ul className="mt-1 flex flex-wrap gap-1.5" aria-label={t.turfs.details}>
            {details.map((detail) => (
              <li key={detail}>
                <Chip>{detail}</Chip>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-2 pt-3">
          <p>
            <span className="font-display text-2xl font-semibold">{f.taka(turf.pricePerHour)}</span>
            <span className="text-ink-soft">{t.common.perHour}</span>
          </p>
          <p className="text-sm">
            <RatingSummary ratingAvg={turf.ratingAvg} reviewCount={turf.reviewCount} />
          </p>
        </div>
      </div>
    </article>
  );
}

export function TurfCardSkeleton() {
  return (
    <div aria-hidden="true" className="card flex flex-col overflow-hidden">
      <div className="aspect-[4/3] animate-pulse bg-line" />
      <div className="flex flex-col gap-3 p-5">
        <div className="h-6 w-2/3 animate-pulse rounded-lg bg-line" />
        <div className="h-4 w-1/2 animate-pulse rounded-lg bg-line" />
        <div className="h-7 w-24 animate-pulse rounded-lg bg-line" />
      </div>
    </div>
  );
}

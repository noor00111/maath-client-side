import Image from "next/image";
import Link from "next/link";
import { Chip } from "@/components/ui/Chip";
import { formatTaka } from "@/lib/format";
import type { TurfSummary } from "../turf.types";
import { PitchArt } from "./PitchArt";

export function TurfCard({ turf }: { turf: TurfSummary }) {
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface">
        {turf.image ? (
          <Image
            src={turf.image}
            alt={turf.imageAlt ?? ""}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            placeholder={typeof turf.image === "string" ? "empty" : "blur"}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <PitchArt sport={turf.sports[0]} className="h-full" />
        )}
        <p className="absolute top-3 right-3 rounded-full bg-white px-3 py-1 text-sm font-semibold shadow-sm">
          {formatTaka(turf.pricePerHour)}
          <span className="font-normal text-ink-soft">/hr</span>
        </p>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-1 pt-4">
        <h3 className="text-xl font-semibold">
          <Link href={`/turfs/${turf.slug}`} className="after:absolute after:inset-0">
            {turf.name}
          </Link>
        </h3>
        <p className="text-ink-soft">
          {turf.area} · {turf.address}
        </p>
        <ul className="mt-1 flex flex-wrap gap-2" aria-label="Details">
          <li>
            <Chip>{turf.surface}</Chip>
          </li>
          <li>
            <Chip>{turf.size}</Chip>
          </li>
          {turf.hasLights && (
            <li>
              <Chip>Night lights</Chip>
            </li>
          )}
        </ul>
      </div>
    </article>
  );
}

import Image from "next/image";
import Link from "next/link";
import { sports } from "./home.data";
import { SectionHeading } from "./SectionHeading";

export function SportsRow() {
  return (
    <section aria-labelledby="sports-title" className="shell py-16 md:py-24">
      <SectionHeading id="sports-title" title="Pick your game">
        Every turf lists the sports it can host, so the search only shows places that fit your game.
      </SectionHeading>
      <ul className="mt-10 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
        {sports.map((sport) => (
          <li key={sport.value}>
            <Link
              href={`/turfs?sport=${sport.value}`}
              className="group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl bg-night p-3 text-white sm:p-6"
            >
              <Image
                src={sport.photo.image}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="-z-20 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-night/85 via-night/20 to-transparent" />
              <span className="font-display text-[clamp(1.05rem,5vw,1.75rem)] font-semibold tracking-[-0.02em] [overflow-wrap:anywhere] sm:text-3xl">{sport.label}</span>
              <span className="mt-1 text-sm text-white/80 sm:text-base">{sport.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

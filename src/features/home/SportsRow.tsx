import Image from "next/image";
import Link from "next/link";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/cn";
import { sportPhotos } from "./home.data";
import { SectionHeading } from "./SectionHeading";

const shapes = [
  "col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto",
  "col-span-2 aspect-[2/1]",
  "aspect-square sm:aspect-[4/3]",
  "aspect-square sm:aspect-[4/3]",
];

export async function SportsRow() {
  const { t } = await getI18n();

  return (
    <section aria-labelledby="sports-title" className="shell py-16 md:py-24">
      <SectionHeading id="sports-title" title={t.home.sports.title}>
        {t.home.sports.text}
      </SectionHeading>
      <ul className="mt-10 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {sportPhotos.map(({ sport, photo }, index) => (
          <li key={sport} className={cn("grid", shapes[index])}>
            <Link
              href={`/turfs?sport=${sport}`}
              className="group relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-night p-4 text-white sm:p-6"
            >
              <Image
                src={photo.image}
                alt=""
                fill
                placeholder="blur"
                sizes={index < 2 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className="-z-20 object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-linear-to-t from-pitch-deep via-pitch-deep/25 to-transparent"
              />
              <span
                className={cn(
                  "font-display leading-tight font-semibold",
                  index === 0 ? "text-3xl sm:text-5xl" : "text-xl sm:text-3xl",
                )}
              >
                {t.sports[sport]}
              </span>
              <span className="mt-1 text-sm text-white/85 sm:text-base">{t.home.sports.notes[sport]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

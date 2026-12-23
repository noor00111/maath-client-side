import type { Metadata } from "next";
import Image from "next/image";
import { licenseUrls, photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Photo credits | Maath",
};

export default function CreditsPage() {
  return (
    <section className="shell py-16 md:py-24">
      <h1 className="font-display font-bold tracking-[-0.025em] text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02]">Photo credits</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">
        Every photo on Maath comes from Wikimedia Commons under a free licence. They are resized and cropped to fit the
        layout.
      </p>
      <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {Object.values(photos).map((photo) => (
          <li key={photo.source} className="flex flex-col gap-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="font-semibold">{photo.alt}</p>
            <p className="text-sm text-ink-soft">
              By {photo.author} ·{" "}
              <a href={licenseUrls[photo.license]} className="underline underline-offset-2 hover:text-ink">
                {photo.license}
              </a>{" "}
              ·{" "}
              <a href={photo.source} className="underline underline-offset-2 hover:text-ink">
                Source
              </a>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

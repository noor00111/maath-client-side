import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getI18n } from "@/i18n/server";
import { photos } from "@/lib/photos";

export async function ForOwners() {
  const { t, f } = await getI18n();
  const text = t.home.owners;

  return (
    <section id="owners" aria-labelledby="owners-title" className="scroll-mt-20 px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="overflow-hidden rounded-[1.75rem] bg-pitch text-white">
        <div className="shell grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-7">
            <h2 id="owners-title" className="title-lg">
              {text.title}
            </h2>
            <ul className="flex flex-col gap-4 text-lg">
              {text.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <Icon name="check" className="mt-1 text-lime" />
                  <span className="text-white/90">{point}</span>
                </li>
              ))}
            </ul>
            <ButtonLink href="/register" size="lg" variant="lime">
              {text.action}
            </ButtonLink>
          </div>

          <figure className="flex min-w-0 flex-col gap-3">
            <div className="relative overflow-hidden rounded-2xl px-4 pt-40 pb-4 sm:px-8 sm:pt-56 sm:pb-8">
              <Image
                src={photos.owners.image}
                alt={photos.owners.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="card relative min-w-0 p-4 text-ink sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-x-4">
                  <p className="title-sm">{text.requests}</p>
                  <p className="text-sm text-ink-soft">Banyan Arena</p>
                </div>
                <ul className="mt-3 divide-y divide-line">
                  {text.sampleTeams.map((team, index) => (
                    <li key={team} className="flex flex-wrap items-center justify-between gap-3 py-3 last:pb-0">
                      <div>
                        <p className="font-semibold">{team}</p>
                        <p className="text-sm text-ink-soft">
                          {text.sampleTimes[index]} · {text.paid(f.taka(2000))}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 text-sm font-semibold">
                        <span className="rounded-lg bg-pitch px-3 py-1.5 text-white">{text.approve}</span>
                        <span className="rounded-lg border border-line px-3 py-1.5">{text.decline}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <figcaption className="text-sm text-white/80">{text.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

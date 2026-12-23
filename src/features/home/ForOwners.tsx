import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { formatTaka } from "@/lib/format";
import { photos } from "@/lib/photos";

const points = [
  "Add your turf with photos, sports, opening hours and price.",
  "Players can only book hours that are free, so one hour is never sold twice.",
  "Paid requests reach you after the payment is checked. Approve or decline in one tap.",
  "See bookings and revenue per day on your dashboard.",
];

const previewRequests = [
  { team: "Team Kolabagan", time: "Sat · 8 PM", amount: 2000 },
  { team: "Office Five", time: "Sat · 9 PM", amount: 2000 },
];

export function ForOwners() {
  return (
    <section id="owners" aria-labelledby="owners-title" className="shell scroll-mt-24 py-8 md:py-12">
      <div className="grid gap-12 rounded-[2rem] bg-ink px-5 py-14 text-white sm:px-10 md:rounded-[2.5rem] md:px-16 md:py-20 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <h2 id="owners-title" className="font-display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.5rem)] leading-[1.02] text-lime [overflow-wrap:anywhere]">
            Own a turf? Fill the empty hours.
          </h2>
          <ul className="flex flex-col gap-3 text-lg text-white/80">
            {points.map((point) => (
              <li key={point} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-lime" />
                {point}
              </li>
            ))}
          </ul>
          <ButtonLink href="/register?role=owner" size="lg" className="self-start">
            List your turf
          </ButtonLink>
        </div>

        <figure className="flex min-w-0 flex-col gap-3">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src={photos.owners.image}
                alt={photos.owners.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div
              aria-hidden="true"
              className="relative -mt-16 ml-4 min-w-0 overflow-hidden rounded-3xl bg-white p-4 text-ink shadow-xl sm:-mt-24 sm:ml-10 sm:p-5 lg:-ml-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4">
                <p className="text-lg font-semibold">Requests</p>
                <p className="text-sm text-ink-soft">Banyan Arena</p>
              </div>
              <ul className="mt-3 flex flex-col gap-2">
                {previewRequests.map((request) => (
                  <li
                    key={request.team}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface px-4 py-3"
                  >
                    <div>
                      <p className="font-semibold">{request.team}</p>
                      <p className="text-sm text-ink-soft">
                        {request.time} · {formatTaka(request.amount)} paid
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-ink px-4 py-1.5 text-sm font-semibold text-white">Approve</span>
                      <span className="rounded-full border border-ink px-4 py-1.5 text-sm font-semibold">Decline</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <figcaption className="text-sm text-white/60">A preview of the owner dashboard.</figcaption>
        </figure>
      </div>
    </section>
  );
}

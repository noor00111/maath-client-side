"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { useOpenTonight } from "@/features/bookings/useBookings";
import { formatHour, formatTaka } from "@/lib/format";
import { SectionHeading } from "./SectionHeading";

function SlotRows() {
  const { data, isPending, isError, refetch } = useOpenTonight();

  if (isPending) {
    return (
      <div aria-busy="true" aria-label="Loading tonight's free hours" className="flex flex-col gap-3 rounded-3xl bg-white p-5 sm:p-7">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-14" />
        ))}
      </div>
    );
  }

  if (isError || data.turfs.length === 0) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-3xl bg-white p-6 sm:p-8">
        <p className="text-lg font-semibold">
          {isError ? "Tonight's hours didn't load." : "Every evening hour is booked or over for today."}
        </p>
        <p className="text-ink-soft">
          {isError ? "Try again, or browse every turf instead." : "Most turfs still have free hours tomorrow."}
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          {isError && (
            <button type="button" onClick={() => refetch()} className="font-semibold underline underline-offset-4">
              Try again
            </button>
          )}
          <ButtonLink href="/turfs" variant="outline">
            Find a turf
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-line rounded-3xl bg-white px-5 shadow-[0_1px_2px_rgb(20_26_17/0.06)] sm:px-7">
      {data.turfs.map(({ turf, hours }) => (
        <li key={turf.id} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold">{turf.name}</p>
            <p className="text-ink-soft">
              {turf.area} · {formatTaka(turf.pricePerHour)}/hr
            </p>
          </div>
          <ul className="flex flex-wrap gap-2" aria-label={`Free hours at ${turf.name}`}>
            {hours.slice(0, 4).map((hour) => (
              <li key={hour}>
                <Link
                  href={`/turfs/${turf.slug}?date=${data.date}&hour=${hour}`}
                  className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 font-semibold transition-colors hover:border-ink hover:bg-lime"
                >
                  {formatHour(hour)}
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export function OpenSlots() {
  return (
    <section aria-labelledby="tonight-title" className="bg-surface py-16 md:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading id="tonight-title" title="Still free tonight">
          Hours nobody has booked yet for tonight. Tap one to open that turf with the time already picked.
        </SectionHeading>
        <SlotRows />
      </div>
    </section>
  );
}

import Link from "next/link";
import { formatHour, formatTaka } from "@/lib/format";
import { sampleOpenSlots, sampleTurfs } from "./home.data";
import { SectionHeading } from "./SectionHeading";

export function OpenSlots() {
  const rows = sampleOpenSlots.flatMap((slot) => {
    const turf = sampleTurfs.find((item) => item.slug === slot.slug);
    return turf ? [{ turf, hours: slot.hours }] : [];
  });

  return (
    <section aria-labelledby="tonight-title" className="bg-surface py-16 md:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading id="tonight-title" title="Still free tonight">
          Hours nobody has booked yet for tonight. Tap one to open that turf with the time already picked.
        </SectionHeading>

        <div>
          <ul className="divide-y divide-line rounded-3xl bg-white px-5 shadow-[0_1px_2px_rgb(20_26_17/0.06)] sm:px-7">
            {rows.map(({ turf, hours }) => (
              <li key={turf.slug} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-lg font-semibold">{turf.name}</p>
                  <p className="text-ink-soft">
                    {turf.area} · {formatTaka(turf.pricePerHour)}/hr
                  </p>
                </div>
                <ul className="flex flex-wrap gap-2" aria-label={`Free hours at ${turf.name}`}>
                  {hours.map((hour) => (
                    <li key={hour}>
                      <Link
                        href={`/turfs/${turf.slug}?hour=${hour}`}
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
          <p className="mt-3 text-sm text-ink-soft">Sample hours. Live times arrive with booking.</p>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { Button, ButtonLink } from "@/components/ui/Button";
import { PitchLines } from "@/components/ui/PitchLines";
import { Skeleton } from "@/components/ui/Skeleton";
import type { OpenTonight } from "@/features/bookings/booking.types";
import { useOpenTonight } from "@/features/bookings/useBookings";
import { useI18n } from "@/i18n/LanguageProvider";
import { SectionHeading } from "./SectionHeading";

function slotHref(slug: string, date: string, hour: number) {
  return `/turfs/${slug}?date=${date}&hour=${hour}`;
}

function TonightBoard({ data }: { data: OpenTonight }) {
  const { t, f } = useI18n();
  const hours = [...new Set(data.turfs.flatMap((row) => row.hours))].sort((a, b) => a - b);

  return (
    <div className="card overflow-hidden text-ink">
      <table className="hidden w-full table-fixed border-collapse md:table">
        <thead>
          <tr className="border-b border-line text-sm">
            <th scope="col" className="w-[30%] px-6 py-4 text-left font-semibold">
              {t.home.tonight.turf}
            </th>
            {hours.map((hour) => (
              <th key={hour} scope="col" className="px-1 py-4 text-center font-medium text-ink-soft">
                {f.hour(hour)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.turfs.map(({ turf, hours: free }) => (
            <tr key={turf.id} className="border-b border-line last:border-0">
              <th scope="row" className="px-6 py-3.5 text-left font-normal">
                <span className="block font-semibold [overflow-wrap:anywhere]">{turf.name}</span>
                <span className="text-sm text-ink-soft">
                  {t.areas[turf.area] ?? turf.area} · {f.taka(turf.pricePerHour)}
                  {t.common.perHour}
                </span>
              </th>
              {hours.map((hour) => {
                const open = free.includes(hour);
                return (
                  <td key={hour} className="p-1">
                    {open ? (
                      <Link
                        href={slotHref(turf.slug, data.date, hour)}
                        aria-label={`${turf.name}, ${f.hour(hour)}`}
                        className="grid h-12 place-items-center rounded-xl bg-mint font-display text-lg font-semibold transition-colors hover:bg-lime"
                      >
                        {f.clockHour(hour)}
                      </Link>
                    ) : (
                      <span className="grid h-12 place-items-center rounded-xl bg-surface">
                        <span className="sr-only">{t.home.tonight.taken}</span>
                        <span aria-hidden="true" className="h-0.5 w-4 rounded-full bg-sage-soft" />
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="divide-y divide-line px-5 md:hidden">
        {data.turfs.map(({ turf, hours: free }) => (
          <li key={turf.id} className="flex flex-col gap-3 py-5">
            <div>
              <p className="text-lg font-semibold">{turf.name}</p>
              <p className="text-ink-soft">
                {t.areas[turf.area] ?? turf.area} · {f.taka(turf.pricePerHour)}
                {t.common.perHour}
              </p>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label={t.home.tonight.freeAt(turf.name)}>
              {free.map((hour) => (
                <li key={hour}>
                  <Link
                    href={slotHref(turf.slug, data.date, hour)}
                    className="inline-flex h-11 items-center rounded-xl bg-mint px-3.5 font-semibold transition-colors hover:bg-lime"
                  >
                    {f.hour(hour)}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Tonight() {
  const { t } = useI18n();
  const { data, isPending, isError, refetch } = useOpenTonight();
  const text = t.home.tonight;

  if (isPending) {
    return (
      <div aria-busy="true" aria-label={text.loading} className="card flex flex-col gap-3 p-5 sm:p-7">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-14" />
        ))}
      </div>
    );
  }

  if (isError || data.turfs.length === 0) {
    return (
      <div className="card flex flex-col items-start gap-3 p-6 text-ink sm:p-8">
        <p className="title-sm">{isError ? text.failed : text.full}</p>
        <p className="text-ink-soft">{isError ? text.failedText : text.fullText}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          {isError && <Button onClick={() => refetch()}>{t.common.tryAgain}</Button>}
          <ButtonLink href="/turfs" variant="outline">
            {t.common.findTurf}
          </ButtonLink>
        </div>
      </div>
    );
  }

  return <TonightBoard data={data} />;
}

export function OpenSlots() {
  const { t } = useI18n();

  return (
    <section aria-labelledby="tonight-title" className="px-2 sm:px-3">
      <div className="floodlit relative isolate overflow-hidden rounded-[1.75rem] py-14 text-white md:py-20">
        <PitchLines className="-z-10" />
        <div className="shell flex flex-col gap-10">
          <SectionHeading id="tonight-title" title={t.home.tonight.title}>
            {t.home.tonight.text}
          </SectionHeading>
          <Tonight />
        </div>
      </div>
    </section>
  );
}

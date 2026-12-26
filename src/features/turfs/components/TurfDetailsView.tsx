"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/LanguageProvider";
import { ButtonLink } from "@/components/ui/Button";
import { BookingPanel } from "@/features/bookings/components/BookingPanel";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { RatingSummary } from "@/features/reviews/components/Stars";
import { TurfReviews } from "@/features/reviews/components/TurfReviews";
import { Skeleton } from "@/components/ui/Skeleton";
import { errorMessage, errorStatus } from "@/lib/api";
import type { TurfDetails } from "../turf.types";
import { useTurf } from "../useTurfs";
import { TurfImage } from "./TurfImage";

function BackLink() {
  const { t } = useI18n();
  return (
    <Link href="/turfs" className="inline-flex items-center gap-2 font-semibold text-ink-soft hover:text-ink">
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4">
        <path d="M12.5 5 7.5 10l5 5" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      {t.turfs.allTurfs}
    </Link>
  );
}

function Facts({ turf }: { turf: TurfDetails }) {
  const { t, f, known } = useI18n();
  const facts = [
    { label: t.turfs.sports, value: turf.sports.map((sport) => t.sports[sport]).join(", ") },
    { label: t.turfs.open, value: f.openHours(turf.openHour, turf.closeHour) },
    { label: t.turfs.surface, value: turf.surface && known(turf.surface) },
    { label: t.turfs.size, value: turf.size && known(turf.size) },
    { label: t.turfs.nightLights, value: turf.hasLights ? t.turfs.yes : t.turfs.no },
  ].filter((fact) => fact.value);

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
      {facts.map((fact) => (
        <div key={fact.label} className="min-w-0">
          <dt className="text-sm text-ink-soft">{fact.label}</dt>
          <dd className="mt-0.5 font-semibold [overflow-wrap:anywhere]">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function DetailsSkeleton() {
  const { t } = useI18n();
  return (
    <div
      aria-busy="true"
      aria-label={t.turfs.loadingOne}
      className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]"
    >
      <Skeleton className="aspect-[4/3] rounded-2xl" />
      <div className="flex flex-col gap-4">
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="mt-4 h-56 rounded-2xl" />
      </div>
    </div>
  );
}

export function TurfDetailsView({ slug }: { slug: string }) {
  const { t, f, lang } = useI18n();
  const { data: turf, isPending, isError, error, refetch } = useTurf(slug);
  const description = (lang === "bn" && turf?.descriptionBn) || turf?.description;

  return (
    <div className="shell pt-8 pb-20 md:pt-10">
      <BackLink />

      {isPending ? (
        <DetailsSkeleton />
      ) : isError ? (
        errorStatus(error) === 404 ? (
          <EmptyState
            className="mt-8"
            title={t.turfs.notFound}
            message={t.turfs.notFoundText}
            action={<ButtonLink href="/turfs">{t.turfs.seeAll}</ButtonLink>}
          />
        ) : (
          <ErrorState className="mt-8" message={errorMessage(error, t.turfs.loadOneFailed)} onRetry={() => refetch()} />
        )
      ) : (
        <article className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-x-14">
          <div className="relative aspect-[4/3] min-w-0 overflow-hidden rounded-2xl bg-surface lg:col-start-1 lg:row-start-1">
            <TurfImage
              src={turf.images[0]}
              alt={t.turfs.inArea(turf.name, t.areas[turf.area] ?? turf.area)}
              sport={turf.sports[0] ?? "football"}
              sizes="(min-width: 1024px) 55vw, 100vw"
              priority
            />
          </div>

          <div className="flex min-w-0 flex-col gap-6 lg:col-start-1 lg:row-start-2">
            <div className="flex flex-col gap-2">
              <h1 className="title-xl">{turf.name}</h1>
              <p className="text-lg text-ink-soft">
                {t.areas[turf.area] ?? turf.area}, {turf.address}
              </p>
              {turf.reviewCount > 0 && (
                <a href="#reviews" className="self-start hover:underline hover:underline-offset-4">
                  <RatingSummary ratingAvg={turf.ratingAvg} reviewCount={turf.reviewCount} />
                </a>
              )}
            </div>

            <div className="flex flex-col gap-6 rounded-2xl bg-surface p-6 sm:p-7">
              <p className="flex items-baseline gap-1.5">
                <span className="text-4xl font-bold">{f.taka(turf.pricePerHour)}</span>
                <span className="text-ink-soft">{t.turfs.forOneHour}</span>
              </p>
              <Facts turf={turf} />
            </div>
          </div>

          <div className="min-w-0 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:self-start">
            <BookingPanel turf={turf} />
          </div>

          <section aria-labelledby="about-title" className="flex min-w-0 flex-col gap-3 lg:col-start-1 lg:row-start-3">
            <h2 id="about-title" className="title-sm">
              {t.turfs.about}
            </h2>
            <p className="max-w-prose text-lg whitespace-pre-line text-ink-soft">
              {description || t.turfs.noDescription}
            </p>
            <p className="text-ink-soft">
              {t.turfs.listedBy} <span className="font-semibold text-ink">{turf.owner.name}</span>
            </p>
          </section>

          <TurfReviews
            turfId={turf.id}
            ratingAvg={turf.ratingAvg}
            reviewCount={turf.reviewCount}
            className="min-w-0 lg:col-start-1 lg:row-start-4"
          />
        </article>
      )}
    </div>
  );
}

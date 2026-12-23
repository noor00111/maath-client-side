import { ButtonLink } from "@/components/ui/Button";
import { FeaturedGrid } from "./FeaturedGrid";
import { SectionHeading } from "./SectionHeading";

export function FeaturedTurfs() {
  return (
    <section aria-labelledby="featured-title" className="shell py-16 md:py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading id="featured-title" title="Turfs worth the trip">
          Surface, size, lights and the hourly price are on every card, so you can compare without opening each one.
        </SectionHeading>
        <ButtonLink href="/turfs" variant="outline" className="self-start md:self-auto">
          See all turfs
        </ButtonLink>
      </div>
      <FeaturedGrid />
    </section>
  );
}

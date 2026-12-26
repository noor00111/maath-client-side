import { ButtonLink } from "@/components/ui/Button";
import { getI18n } from "@/i18n/server";
import { FeaturedGrid } from "./FeaturedGrid";
import { SectionHeading } from "./SectionHeading";

export async function FeaturedTurfs() {
  const { t } = await getI18n();

  return (
    <section aria-labelledby="featured-title" className="bg-surface py-16 md:py-24">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="featured-title" title={t.home.featured.title}>
            {t.home.featured.text}
          </SectionHeading>
          <ButtonLink href="/turfs" variant="outline" className="shrink-0 self-start md:self-auto">
            {t.home.featured.seeAll}
          </ButtonLink>
        </div>
        <FeaturedGrid />
      </div>
    </section>
  );
}

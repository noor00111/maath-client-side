import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "./SectionHeading";

export function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="shell py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <SectionHeading id="reviews-title" title="Reviews from real games">
          Only a player whose booking was completed can review that turf, once per game.
        </SectionHeading>
        <EmptyState
          title="No reviews yet"
          message="The first reviews will appear here after the first games are played."
          action={
            <ButtonLink href="/turfs" variant="outline">
              Find a turf
            </ButtonLink>
          }
        />
      </div>
    </section>
  );
}

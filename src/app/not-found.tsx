import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found | Maath",
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="shell flex flex-1 flex-col items-start justify-center gap-4 py-20">
        <p className="rounded-full bg-lime px-3 py-1 text-sm font-semibold">404</p>
        <h1 className="max-w-3xl font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.03em]">
          We couldn&apos;t find that page
        </h1>
        <p className="max-w-prose text-lg text-ink-soft">
          The link may be old, or the page has moved. Turfs, bookings and payments are all still where you left them.
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <ButtonLink href="/turfs" size="lg">
            Find a turf
          </ButtonLink>
          <ButtonLink href="/" size="lg" variant="ghost">
            Go home
          </ButtonLink>
        </div>
      </main>
      <Footer />
    </>
  );
}

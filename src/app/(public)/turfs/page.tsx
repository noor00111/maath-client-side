import type { Metadata } from "next";
import { Suspense } from "react";
import { TurfBrowser } from "@/features/turfs/components/TurfBrowser";

export const metadata: Metadata = {
  title: "Find a turf | Maath",
  description: "Search football turfs and courts in Dhaka by sport, area, price and night lights.",
};

export default function TurfsPage() {
  return (
    <Suspense>
      <TurfBrowser />
    </Suspense>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { TurfBrowser } from "@/features/turfs/components/TurfBrowser";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.page(t.common.findTurf), description: t.meta.turfsDescription };
}

export default function TurfsPage() {
  return (
    <Suspense>
      <TurfBrowser />
    </Suspense>
  );
}

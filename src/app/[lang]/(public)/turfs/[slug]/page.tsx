import type { Metadata } from "next";
import { Suspense } from "react";
import { TurfDetailsView } from "@/features/turfs/components/TurfDetailsView";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.page(t.meta.turfDetails) };
}

type TurfPageProps = {
  params: Promise<{ slug: string }>;
};

async function TurfFromParams({ params }: TurfPageProps) {
  const { slug } = await params;
  return <TurfDetailsView slug={slug} />;
}

export default function TurfPage({ params }: TurfPageProps) {
  return (
    <Suspense>
      <TurfFromParams params={params} />
    </Suspense>
  );
}

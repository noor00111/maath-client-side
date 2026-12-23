import type { Metadata } from "next";
import { Suspense } from "react";
import { TurfDetailsView } from "@/features/turfs/components/TurfDetailsView";

export const metadata: Metadata = {
  title: "Turf details | Maath",
};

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

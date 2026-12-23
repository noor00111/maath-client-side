import { Suspense } from "react";
import { EditTurf } from "@/features/turfs/components/EditTurf";

type EditTurfPageProps = {
  params: Promise<{ id: string }>;
};

async function EditFromParams({ params }: EditTurfPageProps) {
  const { id } = await params;
  return <EditTurf id={id} />;
}

export default function EditTurfPage({ params }: EditTurfPageProps) {
  return (
    <Suspense>
      <EditFromParams params={params} />
    </Suspense>
  );
}

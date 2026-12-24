"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { toPayload } from "../turf.validation";
import { useCreateTurf } from "../useTurfs";
import { TurfForm } from "./TurfForm";
import { DashboardHeading } from "@/features/dashboard/DashboardHeading";

export function NewTurf() {
  const create = useCreateTurf();
  const router = useRouter();

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <DashboardHeading title="Add a turf" description="Players see these details on the listing and the turf page." />
      <TurfForm
        submitLabel="Add turf"
        pendingLabel="Adding..."
        onSubmit={async (values) => {
          const turf = await create.mutateAsync(toPayload(values));
          toast.success(`${turf.name} is added`);
          router.push("/dashboard/owner/turfs");
        }}
      />
    </div>
  );
}

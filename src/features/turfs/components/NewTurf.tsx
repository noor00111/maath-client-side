"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { toPayload } from "../turf.validation";
import { useCreateTurf } from "../useTurfs";
import { TurfForm } from "./TurfForm";

export function NewTurf() {
  const create = useCreateTurf();
  const router = useRouter();

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-bold tracking-[-0.025em]">Add a turf</h1>
        <p className="text-lg text-ink-soft">Players see these details on the listing and the turf page.</p>
      </div>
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

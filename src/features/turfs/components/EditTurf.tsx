"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { errorMessage, errorStatus } from "@/lib/api";
import { toPayload } from "../turf.validation";
import { useMyTurf, useUpdateTurf } from "../useTurfs";
import { TurfForm, turfToValues } from "./TurfForm";
import { DashboardHeading } from "@/features/dashboard/DashboardHeading";

export function EditTurf({ id }: { id: string }) {
  const { data: turf, isPending, isError, error, refetch } = useMyTurf(id);
  const update = useUpdateTurf();
  const router = useRouter();

  if (isPending) {
    return (
      <div aria-busy="true" aria-label="Loading turf" className="flex max-w-3xl flex-col gap-6">
        <Skeleton className="h-12 w-72 max-w-full" />
        <Skeleton className="h-80 rounded-3xl" />
      </div>
    );
  }

  if (isError) {
    const status = errorStatus(error);
    return status === 404 || status === 403 ? (
      <EmptyState
        title="We couldn't find this turf"
        message="It isn't one of your turfs, or it was deleted."
        action={<ButtonLink href="/dashboard/owner/turfs">Back to my turfs</ButtonLink>}
      />
    ) : (
      <ErrorState message={errorMessage(error, "We couldn't load this turf.")} onRetry={() => refetch()} />
    );
  }

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <DashboardHeading title={`Edit ${turf.name}`} description="Changes show up for players straight away." />
      <TurfForm
        key={turf.updatedAt}
        initialValues={turfToValues(turf)}
        submitLabel="Save changes"
        pendingLabel="Saving..."
        onSubmit={async (values) => {
          const saved = await update.mutateAsync({ id: turf.id, payload: toPayload(values) });
          toast.success(`${saved.name} is saved`);
          router.push("/dashboard/owner/turfs");
        }}
      />
    </div>
  );
}

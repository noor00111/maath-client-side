"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useI18n } from "@/i18n/LanguageProvider";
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
  const { t } = useI18n();
  const { data: turf, isPending, isError, error, refetch } = useMyTurf(id);
  const update = useUpdateTurf();
  const router = useRouter();

  if (isPending) {
    return (
      <div aria-busy="true" aria-label={t.turfs.loadingOne} className="flex max-w-3xl flex-col gap-6">
        <Skeleton className="h-12 w-72 max-w-full" />
        <Skeleton className="h-80 rounded-2xl" />
      </div>
    );
  }

  if (isError) {
    const status = errorStatus(error);
    return status === 404 || status === 403 ? (
      <EmptyState
        title={t.turfs.notFound}
        message={t.myTurfs.notYours}
        action={<ButtonLink href="/dashboard/owner/turfs">{t.myTurfs.back}</ButtonLink>}
      />
    ) : (
      <ErrorState message={errorMessage(error, t.turfs.loadOneFailed)} onRetry={() => refetch()} />
    );
  }

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <DashboardHeading title={t.myTurfs.editOne(turf.name)} description={t.myTurfs.editText} />
      <TurfForm
        key={turf.updatedAt}
        initialValues={turfToValues(turf)}
        submitLabel={t.common.saveChanges}
        pendingLabel={t.common.saving}
        onSubmit={async (values) => {
          const saved = await update.mutateAsync({ id: turf.id, payload: toPayload(values) });
          toast.success(t.myTurfs.saved(saved.name));
          router.push("/dashboard/owner/turfs");
        }}
      />
    </div>
  );
}

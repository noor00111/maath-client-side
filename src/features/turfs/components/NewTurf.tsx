"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useI18n } from "@/i18n/LanguageProvider";
import { toPayload } from "../turf.validation";
import { useCreateTurf } from "../useTurfs";
import { TurfForm } from "./TurfForm";
import { DashboardHeading } from "@/features/dashboard/DashboardHeading";

export function NewTurf() {
  const { t } = useI18n();
  const create = useCreateTurf();
  const router = useRouter();

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <DashboardHeading title={t.myTurfs.add} description={t.myTurfs.newText} />
      <TurfForm
        submitLabel={t.myTurfs.addButton}
        pendingLabel={t.myTurfs.adding}
        onSubmit={async (values) => {
          const turf = await create.mutateAsync(toPayload(values));
          toast.success(t.myTurfs.added(turf.name));
          router.push("/dashboard/owner/turfs");
        }}
      />
    </div>
  );
}

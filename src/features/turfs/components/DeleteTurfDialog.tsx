"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { useI18n } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { FormAlert } from "@/components/ui/FormAlert";
import { errorMessage, errorStatus } from "@/lib/api";
import type { Turf } from "../turf.types";
import { useDeleteTurf, useUpdateTurf } from "../useTurfs";

type DeleteTurfDialogProps = {
  turf: Turf | null;
  onClose: () => void;
};

export function DeleteTurfDialog({ turf, onClose }: DeleteTurfDialogProps) {
  const { t, known } = useI18n();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const remove = useDeleteTurf();
  const hide = useUpdateTurf();
  const { reset } = remove;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (turf && !dialog.open) {
      reset();
      dialog.showModal();
    }
    if (!turf && dialog.open) dialog.close();
  }, [turf, reset]);

  const hasBookings = errorStatus(remove.error) === 409;

  const confirmDelete = () => {
    if (!turf) return;
    remove.mutate(turf.id, {
      onSuccess: () => {
        toast.success(t.myTurfs.deleted(turf.name));
        onClose();
      },
    });
  };

  const hideInstead = () => {
    if (!turf) return;
    hide.mutate(
      { id: turf.id, payload: { isActive: false } },
      {
        onSuccess: () => {
          toast.success(t.myTurfs.hiddenFromPlayers(turf.name));
          onClose();
        },
        onError: (error) => toast.error(known(errorMessage(error))),
      },
    );
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="delete-title"
      className="card m-auto w-[min(28rem,calc(100vw-2rem))] p-0 text-ink backdrop:bg-night/60"
    >
      {turf && (
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <h2 id="delete-title" className="title-sm [overflow-wrap:anywhere]">
            {t.myTurfs.deleteTitle(turf.name)}
          </h2>
          <p className="text-ink-soft">{t.myTurfs.deleteText}</p>
          <FormAlert message={remove.isError ? errorMessage(remove.error) : null} />
          <div className="flex flex-wrap justify-end gap-3">
            <Button variant="ghost" onClick={onClose}>
              {t.common.keepIt}
            </Button>
            {hasBookings || turf.isActive ? (
              <Button variant="outline" onClick={hideInstead} disabled={hide.isPending}>
                {hide.isPending ? t.myTurfs.hiding : t.myTurfs.hideInstead}
              </Button>
            ) : null}
            {!hasBookings && (
              <Button variant="danger" onClick={confirmDelete} disabled={remove.isPending}>
                {remove.isPending ? t.myTurfs.deleting : t.myTurfs.deleteTurf}
              </Button>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

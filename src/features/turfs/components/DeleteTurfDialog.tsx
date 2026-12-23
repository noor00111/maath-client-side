"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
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
        toast.success(`${turf.name} was deleted`);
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
          toast.success(`${turf.name} is hidden from players`);
          onClose();
        },
        onError: (error) => toast.error(errorMessage(error)),
      },
    );
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="delete-title"
      className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-3xl bg-white p-0 text-ink backdrop:bg-night/60"
    >
      {turf && (
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <h2 id="delete-title" className="text-2xl font-semibold [overflow-wrap:anywhere]">
            Delete {turf.name}?
          </h2>
          <p className="text-ink-soft">
            Players won&apos;t find it any more and this can&apos;t be undone. If you only want a break, hide it instead.
          </p>
          <FormAlert message={remove.isError ? errorMessage(remove.error) : null} />
          <div className="flex flex-wrap justify-end gap-3">
            <Button variant="ghost" onClick={onClose}>
              Keep it
            </Button>
            {hasBookings || turf.isActive ? (
              <Button variant="outline" onClick={hideInstead} disabled={hide.isPending}>
                {hide.isPending ? "Hiding..." : "Hide instead"}
              </Button>
            ) : null}
            {!hasBookings && (
              <Button
                onClick={confirmDelete}
                disabled={remove.isPending}
                className="border-danger bg-danger text-white hover:bg-danger/90"
              >
                {remove.isPending ? "Deleting..." : "Delete turf"}
              </Button>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

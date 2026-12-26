"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { FormAlert } from "@/components/ui/FormAlert";
import { Textarea } from "@/components/ui/Textarea";
import { errorMessage, fieldErrors } from "@/lib/api";
import { reviewSchema, type ReviewValues } from "../review.validation";
import type { ReviewTarget } from "../review.types";
import { useSaveReview } from "../useReviews";
import { StarPicker } from "./StarPicker";

function ReviewForm({ target, onClose }: { target: ReviewTarget; onClose: () => void }) {
  const { t } = useI18n();
  const save = useSaveReview();
  const [formError, setFormError] = useState<string | null>(null);
  const editing = target.review !== null;
  const {
    control,
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ReviewValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { rating: target.review?.rating ?? 0, comment: target.review?.comment ?? "" },
  });

  const submit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await save.mutateAsync({ bookingId: target.bookingId, reviewId: target.review?.id ?? null, input: values });
      toast.success(editing ? t.reviews.updated : t.reviews.thanks);
      onClose();
    } catch (error) {
      const serverErrors = fieldErrors(error);
      if (serverErrors.rating) setError("rating", { message: serverErrors.rating });
      if (serverErrors.comment) setError("comment", { message: serverErrors.comment });
      if (!serverErrors.rating && !serverErrors.comment) setFormError(errorMessage(error));
    }
  });

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-5">
      <FormAlert message={formError} />
      <Controller
        control={control}
        name="rating"
        render={({ field, fieldState }) => (
          <StarPicker
            name={field.name}
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
      <Textarea
        label={t.reviews.comment}
        hint={t.reviews.commentHint}
        maxLength={500}
        error={errors.comment?.message}
        {...register("comment")}
      />
      <div className="flex flex-wrap gap-3">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? t.common.saving : editing ? t.common.saveChanges : t.reviews.post}
        </Button>
        <Button variant="ghost" size="lg" onClick={onClose}>
          {t.common.close}
        </Button>
      </div>
    </form>
  );
}

type ReviewDialogProps = {
  target: ReviewTarget | null;
  onClose: () => void;
};

export function ReviewDialog({ target, onClose }: ReviewDialogProps) {
  const { t } = useI18n();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (target && !dialog.open) dialog.showModal();
    if (!target && dialog.open) dialog.close();
  }, [target]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="review-title"
      className="card m-auto w-[min(32rem,calc(100vw-2rem))] p-0 text-ink backdrop:bg-night/60"
    >
      {target && (
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div className="flex flex-col gap-1">
            <h2 id="review-title" className="title-sm [overflow-wrap:anywhere]">
              {target.review ? t.reviews.editTitle : t.reviews.rateTitle}
            </h2>
            <p className="text-ink-soft">
              {target.turfName}, {target.game}
            </p>
          </div>
          <ReviewForm key={target.bookingId} target={target} onClose={onClose} />
        </div>
      )}
    </dialog>
  );
}

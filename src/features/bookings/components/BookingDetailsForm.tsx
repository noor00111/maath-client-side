"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, type ReactNode } from "react";
import { useForm, type Path } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { FormAlert } from "@/components/ui/FormAlert";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { errorMessage, fieldErrors } from "@/lib/api";
import { bookingDetailsSchema, emptyDetails, type BookingDetailsValues } from "../booking.validation";

type BookingDetailsFormProps = {
  defaultValues?: BookingDetailsValues;
  submitLabel: string;
  pendingLabel: string;
  onSubmit: (values: BookingDetailsValues) => Promise<unknown>;
  children?: ReactNode;
};

const fields = Object.keys(emptyDetails) as Path<BookingDetailsValues>[];

export function BookingDetailsForm({
  defaultValues,
  submitLabel,
  pendingLabel,
  onSubmit,
  children,
}: BookingDetailsFormProps) {
  const { t } = useI18n();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<BookingDetailsValues>({
    resolver: zodResolver(bookingDetailsSchema),
    defaultValues: defaultValues ?? emptyDetails,
  });

  const submit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await onSubmit(values);
    } catch (error) {
      const serverErrors = fieldErrors(error);
      const matched = fields.filter((field) => serverErrors[field]);
      for (const field of matched) setError(field, { message: serverErrors[field] });
      if (matched.length === 0) setFormError(errorMessage(error));
    }
  });

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4">
      <FormAlert message={formError} />
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_8rem]">
        <Input
          label={t.booking.teamName}
          autoComplete="off"
          error={errors.teamName?.message}
          {...register("teamName")}
        />
        <Input
          label={t.booking.players}
          type="number"
          inputMode="numeric"
          min={1}
          max={30}
          error={errors.players?.message}
          {...register("players", { valueAsNumber: true })}
        />
      </div>
      <Textarea
        label={t.booking.note}
        hint={t.booking.noteHint}
        className="min-h-24"
        error={errors.note?.message}
        {...register("note")}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? pendingLabel : submitLabel}
        </Button>
        {children}
      </div>
    </form>
  );
}

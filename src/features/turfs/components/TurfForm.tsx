"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState, type ComponentProps, type ReactNode } from "react";
import { useForm, type Path } from "react-hook-form";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { FormAlert } from "@/components/ui/FormAlert";
import { errorMessage, fieldErrors } from "@/lib/api";
import { AREAS, SPORTS, closeHourOptions, openHourOptions } from "../turf.options";
import type { Turf } from "../turf.types";
import { turfFormSchema, type TurfFormValues } from "../turf.validation";

const emptyValues: TurfFormValues = {
  name: "",
  area: "",
  address: "",
  description: "",
  sports: [],
  surface: "",
  size: "",
  pricePerHour: Number.NaN,
  openHour: 6,
  closeHour: 23,
  hasLights: true,
  isActive: true,
  photo: "",
};

export function turfToValues(turf: Turf): TurfFormValues {
  return {
    name: turf.name,
    area: turf.area,
    address: turf.address,
    description: turf.description ?? "",
    sports: turf.sports,
    surface: turf.surface ?? "",
    size: turf.size ?? "",
    pricePerHour: turf.pricePerHour,
    openHour: turf.openHour,
    closeHour: turf.closeHour,
    hasLights: turf.hasLights,
    isActive: turf.isActive,
    photo: turf.images[0] ?? "",
  };
}

const formFields = Object.keys(emptyValues) as Path<TurfFormValues>[];

type TurfFormProps = {
  initialValues?: TurfFormValues;
  submitLabel: string;
  pendingLabel: string;
  onSubmit: (values: TurfFormValues) => Promise<unknown>;
};

function Checkbox({ label, hint, ...props }: { label: string; hint: string } & ComponentProps<"input">) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-line bg-white p-4 has-checked:border-ink">
      <input type="checkbox" className="mt-1 size-5 shrink-0 accent-ink" {...props} />
      <span className="flex flex-col">
        <span className="font-semibold">{label}</span>
        <span className="text-sm text-ink-soft">{hint}</span>
      </span>
    </label>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-5 rounded-3xl bg-white p-6 sm:p-8">
      <legend className="float-left mb-1 w-full text-xl font-semibold">{title}</legend>
      {children}
    </fieldset>
  );
}

export function TurfForm({ initialValues, submitLabel, pendingLabel, onSubmit }: TurfFormProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<TurfFormValues>({
    resolver: zodResolver(turfFormSchema),
    defaultValues: initialValues ?? emptyValues,
  });

  const submit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await onSubmit(values);
      reset(initialValues ? values : emptyValues);
    } catch (error) {
      const serverErrors = fieldErrors(error);
      if (serverErrors.images) serverErrors.photo = serverErrors.images;
      const matched = formFields.filter((field) => serverErrors[field]);
      for (const field of matched) setError(field, { message: serverErrors[field] });
      if (matched.length === 0) setFormError(errorMessage(error));
    }
  });

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-6">
      <FormAlert message={formError} />

      <Section title="The basics">
        <Input label="Turf name" autoComplete="off" error={errors.name?.message} {...register("name")} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Select
            label="Area"
            error={errors.area?.message}
            options={[{ value: "", label: "Pick an area" }, ...AREAS.map((area) => ({ value: area, label: area }))]}
            {...register("area")}
          />
          <Input label="Road or block" hint="For example, Road 27 or Sector 7." error={errors.address?.message} {...register("address")} />
        </div>
        <Textarea
          label="Description (optional)"
          hint="What players should know: parking, changing rooms, the entrance."
          error={errors.description?.message}
          {...register("description")}
        />
      </Section>

      <Section title="What can be played">
        <fieldset aria-describedby={errors.sports ? "sports-error" : undefined}>
          <legend className="mb-3 text-sm font-semibold">Sports</legend>
          <div className="flex flex-wrap gap-2">
            {SPORTS.map((sport) => (
              <label
                key={sport.value}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-line bg-white px-4 font-semibold transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
              >
                <input type="checkbox" value={sport.value} className="sr-only" {...register("sports")} />
                {sport.label}
              </label>
            ))}
          </div>
          {errors.sports && (
            <p id="sports-error" className="mt-2 text-sm text-danger">
              {errors.sports.message}
            </p>
          )}
        </fieldset>
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Surface (optional)" hint="For example, artificial grass." error={errors.surface?.message} {...register("surface")} />
          <Input label="Size (optional)" hint="For example, 5-a-side." error={errors.size?.message} {...register("size")} />
        </div>
      </Section>

      <Section title="Price and hours">
        <div className="grid gap-5 sm:grid-cols-3">
          <Input
            label="Price for one hour (৳)"
            type="number"
            inputMode="numeric"
            min={100}
            step={50}
            error={errors.pricePerHour?.message}
            {...register("pricePerHour", { valueAsNumber: true })}
          />
          <Select
            label="Opens at"
            options={openHourOptions}
            error={errors.openHour?.message}
            {...register("openHour", { valueAsNumber: true })}
          />
          <Select
            label="Closes at"
            options={closeHourOptions}
            error={errors.closeHour?.message}
            {...register("closeHour", { valueAsNumber: true })}
          />
        </div>
        <Checkbox label="Night lights" hint="Floodlights for evening games." {...register("hasLights")} />
      </Section>

      <Section title="Photo and visibility">
        <Input
          label="Photo link (optional)"
          type="url"
          hint="A direct link to a photo of the turf. Without one, a drawing of the pitch is shown."
          error={errors.photo?.message}
          {...register("photo")}
        />
        <Checkbox
          label="Show in search"
          hint="Untick to hide the turf from players without deleting it."
          {...register("isActive")}
        />
      </Section>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="lg" disabled={isSubmitting || (Boolean(initialValues) && !isDirty)}>
          {isSubmitting ? pendingLabel : submitLabel}
        </Button>
        <ButtonLink href="/dashboard/owner/turfs" variant="ghost" size="lg">
          Cancel
        </ButtonLink>
      </div>
    </form>
  );
}

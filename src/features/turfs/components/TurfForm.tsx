"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, type ComponentProps, type ReactNode } from "react";
import { useForm, type Path } from "react-hook-form";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { FormAlert } from "@/components/ui/FormAlert";
import { errorMessage, fieldErrors } from "@/lib/api";
import { AREAS, SPORTS } from "../turf.options";
import type { Turf } from "../turf.types";
import { turfFormSchema, type TurfFormValues } from "../turf.validation";

const emptyValues: TurfFormValues = {
  name: "",
  area: "",
  address: "",
  description: "",
  descriptionBn: "",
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
    descriptionBn: turf.descriptionBn ?? "",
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
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-white p-4 has-checked:border-pitch has-checked:bg-mint/50">
      <input type="checkbox" className="mt-1 size-5 shrink-0 accent-pitch" {...props} />
      <span className="flex flex-col">
        <span className="font-semibold">{label}</span>
        <span className="text-sm text-ink-soft">{hint}</span>
      </span>
    </label>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="card flex min-w-0 flex-col gap-5 p-6 sm:p-8">
      <legend className="float-left mb-1 w-full title-sm">{title}</legend>
      {children}
    </fieldset>
  );
}

export function TurfForm({ initialValues, submitLabel, pendingLabel, onSubmit }: TurfFormProps) {
  const { t, f, known } = useI18n();
  const text = t.myTurfs.form;
  const hours = Array.from({ length: 24 }, (_, hour) => hour);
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

      <Section title={text.basics}>
        <Input label={text.name} autoComplete="off" error={errors.name?.message} {...register("name")} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Select
            label={t.turfs.area}
            error={errors.area?.message}
            options={[
              { value: "", label: text.pickArea },
              ...AREAS.map((area) => ({ value: area, label: t.areas[area] })),
            ]}
            {...register("area")}
          />
          <Input
            label={text.address}
            hint={text.addressHint}
            error={errors.address?.message}
            {...register("address")}
          />
        </div>
        <Textarea
          label={text.description}
          hint={text.descriptionHint}
          error={errors.description?.message}
          {...register("description")}
        />
        <Textarea
          label={text.descriptionBn}
          hint={text.descriptionBnHint}
          error={errors.descriptionBn?.message}
          {...register("descriptionBn")}
        />
      </Section>

      <Section title={text.canPlay}>
        <fieldset aria-describedby={errors.sports ? "sports-error" : undefined}>
          <legend className="mb-3 text-sm font-semibold">{t.turfs.sports}</legend>
          <div className="flex flex-wrap gap-2">
            {SPORTS.map((sport) => (
              <label
                key={sport}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-line bg-white px-4 font-semibold transition-colors hover:border-pitch has-checked:border-pitch has-checked:bg-pitch has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
              >
                <input type="checkbox" value={sport} className="sr-only" {...register("sports")} />
                {t.sports[sport]}
              </label>
            ))}
          </div>
          {errors.sports && (
            <p id="sports-error" className="mt-2 text-sm text-danger">
              {known(errors.sports.message ?? "")}
            </p>
          )}
        </fieldset>
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label={text.surface}
            hint={text.surfaceHint}
            error={errors.surface?.message}
            {...register("surface")}
          />
          <Input label={text.size} hint={text.sizeHint} error={errors.size?.message} {...register("size")} />
        </div>
      </Section>

      <Section title={text.priceAndHours}>
        <div className="grid gap-5 sm:grid-cols-3">
          <Input
            label={text.price}
            type="number"
            inputMode="numeric"
            min={100}
            step={50}
            error={errors.pricePerHour?.message}
            {...register("pricePerHour", { valueAsNumber: true })}
          />
          <Select
            label={text.opens}
            options={hours.map((hour) => ({ value: String(hour), label: f.hour(hour) }))}
            error={errors.openHour?.message}
            {...register("openHour", { valueAsNumber: true })}
          />
          <Select
            label={text.closes}
            options={hours.map((hour) => ({ value: String(hour + 1), label: f.closing(hour + 1) }))}
            error={errors.closeHour?.message}
            {...register("closeHour", { valueAsNumber: true })}
          />
        </div>
        <Checkbox label={t.turfs.nightLights} hint={text.lightsHint} {...register("hasLights")} />
      </Section>

      <Section title={text.photoAndVisibility}>
        <Input
          label={text.photo}
          type="url"
          hint={text.photoHint}
          error={errors.photo?.message}
          {...register("photo")}
        />
        <Checkbox label={text.visible} hint={text.visibleHint} {...register("isActive")} />
      </Section>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="lg" disabled={isSubmitting || (Boolean(initialValues) && !isDirty)}>
          {isSubmitting ? pendingLabel : submitLabel}
        </Button>
        <ButtonLink href="/dashboard/owner/turfs" variant="ghost" size="lg">
          {t.common.cancel}
        </ButtonLink>
      </div>
    </form>
  );
}

"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { useI18n } from "@/i18n/LanguageProvider";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { errorMessage, fieldErrors } from "@/lib/api";
import { registerSchema, type RegisterValues } from "../auth.validation";
import { useRegister } from "../useAuth";
import { FormAlert } from "@/components/ui/FormAlert";
import { GoogleButton } from "./GoogleButton";
import { PasswordInput } from "./PasswordInput";

const fields = ["name", "email", "password"] as const;

export function RegisterForm() {
  const { t } = useI18n();
  const signUp = useRegister();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const onSubmit = handleSubmit((values) =>
    signUp.mutate(values, {
      onError: (error) => {
        const serverErrors = fieldErrors(error);
        for (const field of fields) {
          if (serverErrors[field]) setError(field, { message: serverErrors[field] });
        }
      },
    }),
  );

  const hasFieldErrors = signUp.isError && Object.keys(fieldErrors(signUp.error)).length > 0;

  return (
    <div className="flex flex-col gap-6">
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
        <FormAlert message={signUp.isError && !hasFieldErrors ? errorMessage(signUp.error) : null} />
        <Input label={t.auth.name} autoComplete="name" error={errors.name?.message} {...register("name")} />
        <Input
          label={t.auth.email}
          spellCheck={false}
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <PasswordInput
          label={t.auth.password}
          autoComplete="new-password"
          hint={t.auth.passwordHint}
          error={errors.password?.message}
          {...register("password")}
        />
        <Button type="submit" size="lg" disabled={signUp.isPending || signUp.isSuccess}>
          {signUp.isPending ? t.auth.creating : t.auth.create}
        </Button>
      </form>
      <GoogleButton />
      <p className="text-ink-soft">
        {t.auth.haveAccount}{" "}
        <Link href="/login" className="font-semibold text-ink underline underline-offset-4">
          {t.nav.logIn}
        </Link>
      </p>
    </div>
  );
}

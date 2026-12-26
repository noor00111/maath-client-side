"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { useI18n } from "@/i18n/LanguageProvider";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { errorMessage } from "@/lib/api";
import { loginSchema, type LoginValues } from "../auth.validation";
import { useLogin } from "../useAuth";
import { FormAlert } from "@/components/ui/FormAlert";
import { GoogleButton } from "./GoogleButton";
import { PasswordInput } from "./PasswordInput";

export function LoginForm() {
  const { t } = useI18n();
  const login = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "" } });

  return (
    <div className="flex flex-col gap-6">
      <form noValidate onSubmit={handleSubmit((values) => login.mutate(values))} className="flex flex-col gap-5">
        <FormAlert message={login.isError ? errorMessage(login.error) : null} />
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
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <Button type="submit" size="lg" disabled={login.isPending || login.isSuccess}>
          {login.isPending ? t.auth.loggingIn : t.auth.logIn}
        </Button>
      </form>
      <GoogleButton />
      <p className="text-ink-soft">
        {t.auth.newHere}{" "}
        <Link href="/register" className="font-semibold text-ink underline underline-offset-4">
          {t.auth.createLink}
        </Link>
      </p>
    </div>
  );
}

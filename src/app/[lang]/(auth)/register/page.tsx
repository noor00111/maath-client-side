import type { Metadata } from "next";
import { AuthHeading } from "@/features/auth/components/AuthHeading";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.page(t.auth.registerTitle) };
}

export default async function RegisterPage() {
  const { t } = await getI18n();

  return (
    <>
      <AuthHeading title={t.auth.registerTitle}>{t.auth.registerText}</AuthHeading>
      <RegisterForm />
    </>
  );
}

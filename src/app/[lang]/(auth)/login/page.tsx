import type { Metadata } from "next";
import { AuthHeading } from "@/features/auth/components/AuthHeading";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.page(t.nav.logIn) };
}

export default async function LoginPage() {
  const { t } = await getI18n();

  return (
    <>
      <AuthHeading title={t.auth.loginTitle}>{t.auth.loginText}</AuthHeading>
      <LoginForm />
    </>
  );
}

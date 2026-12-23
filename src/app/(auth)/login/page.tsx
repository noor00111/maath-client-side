import type { Metadata } from "next";
import { AuthHeading } from "@/features/auth/components/AuthHeading";
import { LoginForm } from "@/features/auth/components/LoginForm";

export const metadata: Metadata = {
  title: "Log in | Maath",
};

export default function LoginPage() {
  return (
    <>
      <AuthHeading title="Welcome back">Log in to book an hour and see your bookings.</AuthHeading>
      <LoginForm />
    </>
  );
}

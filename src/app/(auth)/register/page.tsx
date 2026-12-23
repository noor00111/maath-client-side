import type { Metadata } from "next";
import { AuthHeading } from "@/features/auth/components/AuthHeading";
import { RegisterForm } from "@/features/auth/components/RegisterForm";

export const metadata: Metadata = {
  title: "Create an account | Maath",
};

export default function RegisterPage() {
  return (
    <>
      <AuthHeading title="Create your account">
        New accounts are player accounts. Own a turf? An admin can switch your account to an owner account.
      </AuthHeading>
      <RegisterForm />
    </>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { PaymentResult } from "@/features/payments/components/PaymentResult";

export const metadata: Metadata = {
  title: "Payment | Maath",
  robots: { index: false },
};

export default function PaymentCancelledPage() {
  return (
    <Suspense>
      <PaymentResult outcome="cancelled" />
    </Suspense>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { PaymentResult } from "@/features/payments/components/PaymentResult";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.page(t.meta.payment), robots: { index: false } };
}

export default function PaymentCancelledPage() {
  return (
    <Suspense>
      <PaymentResult outcome="cancelled" />
    </Suspense>
  );
}

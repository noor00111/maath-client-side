"use client";

import { toast } from "sonner";
import { useI18n } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { errorMessage } from "@/lib/api";
import { usePay } from "../usePay";

type PayButtonProps = {
  bookingId: string;
  amount: number;
  size?: "md" | "lg";
  className?: string;
};

export function PayButton({ bookingId, amount, size, className }: PayButtonProps) {
  const { t, f, known } = useI18n();
  const pay = usePay();
  const leaving = pay.isPending || pay.isSuccess;

  const start = () => pay.mutate(bookingId, { onError: (error) => toast.error(known(errorMessage(error))) });

  return (
    <Button size={size} className={className} disabled={leaving} onClick={start}>
      {leaving ? t.payments.opening : t.payments.pay(f.taka(amount))}
    </Button>
  );
}

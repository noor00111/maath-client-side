"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { errorMessage } from "@/lib/api";
import { formatTaka } from "@/lib/format";
import { usePay } from "../usePay";

type PayButtonProps = {
  bookingId: string;
  amount: number;
  size?: "md" | "lg";
  className?: string;
};

export function PayButton({ bookingId, amount, size, className }: PayButtonProps) {
  const pay = usePay();
  const leaving = pay.isPending || pay.isSuccess;

  const start = () => pay.mutate(bookingId, { onError: (error) => toast.error(errorMessage(error)) });

  return (
    <Button size={size} className={className} disabled={leaving} onClick={start}>
      {leaving ? "Opening payment..." : `Pay ${formatTaka(amount)}`}
    </Button>
  );
}

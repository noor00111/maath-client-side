import { useI18n } from "@/i18n/LanguageProvider";
import { ButtonAnchor } from "@/components/ui/Button";

export function ReceiptLink({ bookingId }: { bookingId: string }) {
  const { t } = useI18n();
  return (
    <ButtonAnchor href={`/api/payments/receipt/${encodeURIComponent(bookingId)}`} download variant="outline">
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4">
        <path
          d="M10 3v10m0 0-4-4m4 4 4-4M4 16h12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {t.payments.receipt}
    </ButtonAnchor>
  );
}

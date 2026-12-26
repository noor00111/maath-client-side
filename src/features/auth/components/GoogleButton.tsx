"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui/Button";
import { errorMessage } from "@/lib/api";
import type { Messages } from "@/i18n/messages/en";
import { isGoogleEnabled } from "@/lib/firebase";
import { useGoogleLogin } from "../useAuth";

const cancelledCodes = ["auth/popup-closed-by-user", "auth/cancelled-popup-request"];

function googleError(error: unknown, text: Messages["auth"]) {
  const code = typeof error === "object" && error && "code" in error ? String(error.code) : "";
  if (cancelledCodes.includes(code)) return null;
  if (code === "auth/popup-blocked") return text.popupBlocked;
  return errorMessage(error, text.googleFailed);
}

export function GoogleButton() {
  const { t, known } = useI18n();
  const google = useGoogleLogin();

  if (!isGoogleEnabled) return null;

  const message = google.isError ? googleError(google.error, t.auth) : null;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-4 text-sm text-ink-soft">
        <span className="h-px flex-1 bg-line" />
        {t.auth.or}
        <span className="h-px flex-1 bg-line" />
      </div>
      <Button variant="outline" size="lg" disabled={google.isPending} onClick={() => google.mutate()}>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
          <path
            fill="#4285F4"
            d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z"
          />
          <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" />
          <path
            fill="#EA4335"
            d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z"
          />
        </svg>
        {google.isPending ? t.auth.openingGoogle : t.auth.google}
      </Button>
      {message && (
        <p role="alert" className="text-sm text-danger">
          {known(message)}
        </p>
      )}
    </div>
  );
}

import { useI18n } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";
import { Button } from "./Button";

type ErrorStateProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
};

export function ErrorState({ title, message, onRetry, className }: ErrorStateProps) {
  const { t, known } = useI18n();
  return (
    <div role="alert" className={cn("flex min-w-0 flex-col items-start gap-3 card p-6 sm:p-8", className)}>
      <h3 className="title-sm text-danger">{title ?? t.common.somethingWrong}</h3>
      <p className="max-w-prose text-ink-soft">{known(message)}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry} className="mt-2">
          {t.common.tryAgain}
        </Button>
      )}
    </div>
  );
}

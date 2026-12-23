import { cn } from "@/lib/cn";
import { Button } from "./Button";

type ErrorStateProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
};

export function ErrorState({ title = "Something went wrong", message, onRetry, className }: ErrorStateProps) {
  return (
    <div role="alert" className={cn("flex min-w-0 flex-col items-start gap-3 rounded-3xl bg-surface p-6 sm:p-8", className)}>
      <h3 className="text-xl font-semibold text-danger">{title}</h3>
      <p className="max-w-prose text-ink-soft">{message}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry} className="mt-2">
          Try again
        </Button>
      )}
    </div>
  );
}

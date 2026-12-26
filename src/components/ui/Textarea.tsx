import { useId, type ComponentProps } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

type TextareaProps = ComponentProps<"textarea"> & {
  label: string;
  error?: string;
  hint?: string;
};

export function Textarea({ label, error, hint, id, className, ...props }: TextareaProps) {
  const { known } = useI18n();
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const messageId = `${textareaId}-message`;
  const message = error ? known(error) : hint;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={textareaId} className="text-sm font-semibold">
        {label}
      </label>
      <textarea
        id={textareaId}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={cn(
          "min-h-32 rounded-xl border bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft",
          error ? "border-danger" : "border-line focus:border-pitch",
          className,
        )}
        {...props}
      />
      {message && (
        <p id={messageId} className={cn("text-sm", error ? "text-danger" : "text-ink-soft")}>
          {message}
        </p>
      )}
    </div>
  );
}

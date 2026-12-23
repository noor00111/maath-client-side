import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

type InputProps = ComponentProps<"input"> & {
  label: string;
  error?: string;
  hint?: string;
};

export function Input({ label, error, hint, id, className, ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error ?? hint;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={cn(
          "h-12 rounded-2xl border-2 bg-white px-4 text-base text-ink placeholder:text-ink-soft",
          error ? "border-danger" : "border-line focus:border-ink",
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

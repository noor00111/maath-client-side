import { useId, type ComponentProps } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

type Option = {
  value: string;
  label: string;
};

type SelectProps = ComponentProps<"select"> & {
  label: string;
  options: Option[];
  error?: string;
};

export function Select({ label, options, error, id, className, ...props }: SelectProps) {
  const { known } = useI18n();
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const errorId = `${selectId}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={selectId} className="text-sm font-semibold">
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "h-12 w-full appearance-none rounded-xl border bg-white pr-10 pl-4 text-base text-ink",
            error ? "border-danger" : "border-line focus:border-pitch",
            className,
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
        >
          <path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      {error && (
        <p id={errorId} className="text-sm text-danger">
          {known(error)}
        </p>
      )}
    </div>
  );
}

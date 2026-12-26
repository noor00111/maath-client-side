"use client";

import { useId } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { useDebouncedField } from "@/lib/useDebouncedField";

type SearchFieldProps = {
  value: string;
  onCommit: (value: string) => void;
  label: string;
  placeholder: string;
};

export function SearchField({ value, onCommit, label, placeholder }: SearchFieldProps) {
  const { t } = useI18n();
  const id = useId();
  const [text, setText] = useDebouncedField(value, onCommit, 350);

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="flex h-13 items-center gap-3 rounded-xl border border-line bg-white px-4 focus-within:border-pitch focus-within:ring-3 focus-within:ring-mint">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-ink-soft">
          <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          id={id}
          type="search"
          name="search"
          value={text}
          maxLength={100}
          autoComplete="off"
          placeholder={placeholder}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") onCommit(text.trim());
          }}
          className="h-full w-full min-w-0 bg-transparent text-base outline-none placeholder:text-ink-soft [&::-webkit-search-cancel-button]:hidden"
        />
        {text && (
          <button
            type="button"
            onClick={() => {
              setText("");
              onCommit("");
            }}
            className="shrink-0 rounded-full px-2 py-1 text-sm font-semibold text-ink-soft hover:text-ink"
          >
            {t.common.clear}
          </button>
        )}
      </div>
    </div>
  );
}

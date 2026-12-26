"use client";

import { useState, type ComponentProps } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { Input } from "@/components/ui/Input";

type PasswordInputProps = Omit<ComponentProps<typeof Input>, "type">;

export function PasswordInput(props: PasswordInputProps) {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Input {...props} type={visible ? "text" : "password"} className="pr-20" />
      <button
        type="button"
        onClick={() => setVisible((value) => !value)}
        aria-pressed={visible}
        className="absolute top-[1.85rem] right-2 h-9 rounded-lg px-3 text-sm font-semibold text-ink-soft hover:bg-surface hover:text-ink"
      >
        {visible ? t.auth.hide : t.auth.show}
      </button>
    </div>
  );
}

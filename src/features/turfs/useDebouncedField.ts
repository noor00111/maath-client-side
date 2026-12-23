"use client";

import { useEffect, useState } from "react";

export function useDebouncedField(value: string, commit: (value: string) => void, delay = 400) {
  const [text, setText] = useState(value);
  const [lastValue, setLastValue] = useState(value);

  if (value !== lastValue) {
    setLastValue(value);
    if (value !== text.trim()) setText(value);
  }

  useEffect(() => {
    if (text.trim() === value) return;
    const timer = setTimeout(() => commit(text.trim()), delay);
    return () => clearTimeout(timer);
  }, [text, value, commit, delay]);

  return [text, setText] as const;
}

"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Lang } from "./config";
import { i18n } from "./index";

const LanguageContext = createContext<Lang>("en");

export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LanguageContext value={lang}>{children}</LanguageContext>;
}

export function useI18n() {
  return i18n[useContext(LanguageContext)];
}

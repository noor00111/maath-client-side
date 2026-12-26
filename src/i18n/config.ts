export const languages = ["en", "bn"] as const;

export type Lang = (typeof languages)[number];

export const LANG_COOKIE = "lang";

export function isLang(value: unknown): value is Lang {
  return languages.some((lang) => lang === value);
}

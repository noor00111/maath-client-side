import type { Lang } from "./config";
import { makeFormat } from "./format";
import { bn } from "./messages/bn";
import { en, type Messages } from "./messages/en";

export type CountWord = keyof Messages["count"];

function makeI18n(lang: Lang, t: Messages) {
  const f = makeFormat(lang);

  return {
    lang,
    t,
    f,
    count: (word: CountWord, total: number) => t.count[word](total, f.num(total)),
    known: (text: string) => t.known[text] ?? text,
  };
}

export type I18n = ReturnType<typeof makeI18n>;

export const i18n: Record<Lang, I18n> = {
  en: makeI18n("en", en),
  bn: makeI18n("bn", bn),
};

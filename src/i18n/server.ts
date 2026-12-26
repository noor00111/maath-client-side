import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLang } from "./config";
import { i18n } from "./index";

export async function getI18n() {
  const current = await lang();
  if (!isLang(current)) notFound();
  return i18n[current];
}

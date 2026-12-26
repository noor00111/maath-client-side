import type { Metadata, Viewport } from "next";
import { Anek_Bangla, Anek_Latin, Instrument_Sans } from "next/font/google";
import { languages } from "@/i18n/config";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { getI18n } from "@/i18n/server";
import { cn } from "@/lib/cn";
import { Providers } from "./providers";
import "../globals.css";

const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
const anekLatin = Anek_Latin({ subsets: ["latin"], variable: "--font-anek-latin" });
const anekBangla = Anek_Bangla({ subsets: ["bengali", "latin"], variable: "--font-anek-bangla" });

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.title, description: t.meta.description };
}

export const viewport: Viewport = { themeColor: "#ffffff" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { lang } = await getI18n();

  return (
    <html lang={lang} className={cn(instrumentSans.variable, anekLatin.variable, anekBangla.variable, "antialiased")}>
      <body className="flex min-h-svh flex-col">
        <LanguageProvider lang={lang}>
          <Providers>{children}</Providers>
        </LanguageProvider>
      </body>
    </html>
  );
}

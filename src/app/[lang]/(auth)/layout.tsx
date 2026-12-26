import Image from "next/image";
import type { ReactNode } from "react";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { Logo } from "@/components/layout/Logo";
import { SkipLink } from "@/components/layout/SkipLink";
import { getI18n } from "@/i18n/server";
import { photos } from "@/lib/photos";

export default async function AuthLayout({ children }: { children: ReactNode }) {
  const { t } = await getI18n();

  return (
    <div className="grid min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <SkipLink />
      <div className="flex min-w-0 flex-col px-[clamp(1rem,4vw,2.5rem)] py-5">
        <div className="flex items-center justify-between">
          <Logo />
          <LanguageSwitch />
        </div>
        <main id="content" className="flex flex-1 items-center py-12">
          <div className="mx-auto w-full max-w-md">{children}</div>
        </main>
      </div>
      <div className="relative m-3 hidden overflow-hidden rounded-[1.75rem] bg-pitch-deep lg:block">
        <Image
          src={photos.nightMatch.image}
          alt=""
          fill
          preload
          placeholder="blur"
          sizes="50vw"
          className="object-cover object-[60%_center]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-pitch-deep via-pitch-deep/30 to-transparent" />
        <p className="title-md absolute inset-x-10 bottom-10 max-w-md text-white">{t.auth.panel}</p>
      </div>
    </div>
  );
}

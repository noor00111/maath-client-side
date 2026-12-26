import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ButtonLink } from "@/components/ui/Button";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.page(t.meta.notFound) };
}

export default async function NotFound() {
  const { t, f } = await getI18n();

  return (
    <>
      <Navbar />
      <main id="content" className="shell flex flex-1 flex-col items-start justify-center gap-4 py-20">
        <p className="rounded-full bg-mint px-3 py-1 text-sm font-semibold">{f.num(404)}</p>
        <h1 className="title-xl max-w-3xl">{t.errors.notFoundTitle}</h1>
        <p className="max-w-prose text-lg text-ink-soft">{t.errors.notFoundText}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <ButtonLink href="/turfs" size="lg">
            {t.common.findTurf}
          </ButtonLink>
          <ButtonLink href="/" size="lg" variant="ghost">
            {t.common.goHome}
          </ButtonLink>
        </div>
      </main>
      <Footer />
    </>
  );
}

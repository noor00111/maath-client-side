import Link from "next/link";
import { getI18n } from "@/i18n/server";
import { Logo } from "./Logo";

export async function Footer() {
  const { t } = await getI18n();

  const groups = [
    {
      title: t.footer.play,
      links: [
        { href: "/turfs", label: t.nav.findTurf },
        { href: "/#faq", label: t.footer.questions },
      ],
    },
    {
      title: t.footer.own,
      links: [
        { href: "/#owners", label: t.footer.howOwners },
        { href: "/register", label: t.footer.listTurf },
      ],
    },
    {
      title: t.footer.account,
      links: [
        { href: "/login", label: t.nav.logIn },
        { href: "/register", label: t.nav.signUp },
      ],
    },
  ];

  return (
    <footer className="mt-auto bg-pitch-deep text-white">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="flex flex-col items-start gap-4">
          <Logo light />
          <p className="max-w-xs text-white/75">{t.footer.tagline}</p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="font-semibold">{group.title}</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/75 transition-colors hover:text-lime">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-5 text-sm text-white/70 sm:flex-row sm:justify-between">
          <p>{t.footer.sandbox}</p>
          <Link href="/credits" className="hover:text-white">
            {t.footer.credits}
          </Link>
        </div>
      </div>
    </footer>
  );
}

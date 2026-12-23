import Link from "next/link";
import { Logo } from "./Logo";

const groups = [
  {
    title: "Play",
    links: [
      { href: "/turfs", label: "Find a turf" },
      { href: "/#faq", label: "Questions" },
    ],
  },
  {
    title: "Own a turf",
    links: [
      { href: "/#owners", label: "How it works for owners" },
      { href: "/register?role=owner", label: "List your turf" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/login", label: "Log in" },
      { href: "/register", label: "Sign up" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-night text-white">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="flex flex-col gap-3 [&_a]:text-white">
          <Logo />
          <p className="max-w-xs text-white/70">Turfs and courts in Dhaka, booked by the hour.</p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="font-semibold text-lime">{group.title}</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/70 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-5 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>Payments run through the SSLCommerz sandbox.</p>
          <Link href="/credits" className="hover:text-white">
            Photo credits
          </Link>
        </div>
      </div>
    </footer>
  );
}

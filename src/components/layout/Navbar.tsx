"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useI18n } from "@/i18n/LanguageProvider";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { NavAuth } from "./NavAuth";
import { SkipLink } from "./SkipLink";

export function Navbar() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const links = [
    { href: "/turfs", label: t.nav.findTurf },
    { href: "/#owners", label: t.nav.forOwners },
    { href: "/#faq", label: t.nav.help },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/90 backdrop-blur-lg">
      <SkipLink />
      <nav aria-label={t.nav.main} className="shell flex h-17 items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <Logo />
          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-xl px-3 py-2.5 font-medium transition-colors hover:bg-surface"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-1">
          <LanguageSwitch />
          <div className="hidden lg:block">
            <NavAuth />
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-xl hover:bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
              <path
                d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden lg:hidden"
          >
            <div className="shell flex flex-col gap-1 pb-6">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="rounded-xl px-3 py-3 text-lg font-medium hover:bg-surface"
                >
                  {link.label}
                </Link>
              ))}
              <NavAuth mobile onNavigate={close} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

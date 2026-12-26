import Link from "next/link";
import { cn } from "@/lib/cn";

type Tab = {
  label: string;
  href: string;
  active: boolean;
};

export function FilterTabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  return (
    <nav aria-label={label} className="flex flex-wrap gap-1.5">
      {tabs.map((tab) => (
        <Link
          key={tab.label}
          href={tab.href}
          aria-current={tab.active ? "page" : undefined}
          className={cn(
            "inline-flex min-h-10 shrink-0 items-center rounded-xl border px-3.5 text-sm font-semibold transition-colors",
            tab.active
              ? "border-pitch bg-pitch text-white"
              : "border-line bg-white text-ink hover:border-pitch hover:bg-mint",
          )}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}

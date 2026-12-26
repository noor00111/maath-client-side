"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Skeleton } from "@/components/ui/Skeleton";
import { useI18n } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";
import { CountUp } from "./CountUp";

type StatCardProps = {
  label: string;
  icon: IconName;
  value: number | string;
  format?: (value: number) => string;
  hint?: ReactNode;
  link?: { href: string; label: string };
  highlight?: boolean;
};

export function StatCard({ label, icon, value, format, hint, link, highlight = false }: StatCardProps) {
  const { f } = useI18n();

  return (
    <div
      className={cn(
        "card flex min-w-0 flex-col gap-3 p-4 last:odd:col-span-2 sm:p-5 lg:last:odd:col-span-1",
        highlight && "border-transparent bg-lime",
      )}
    >
      <dt className="flex items-start justify-between gap-2 font-medium">
        <span className="min-w-0 pt-1.5">{label}</span>
        <span
          className={cn(
            "hidden size-9 shrink-0 place-items-center rounded-xl sm:grid",
            highlight ? "bg-ink text-lime" : "bg-mint text-pitch",
          )}
        >
          <Icon name={icon} />
        </span>
      </dt>
      <dd className="flex flex-1 flex-col gap-1.5">
        <span
          className={cn("figure-lg", typeof value === "number" ? "tabular-nums" : "text-[clamp(1.5rem,2.6vw,2rem)]")}
        >
          {typeof value === "number" ? <CountUp value={value} format={format ?? f.num} /> : value}
        </span>
        {hint && <span className={cn("text-sm text-pretty", highlight ? "text-ink" : "text-ink-soft")}>{hint}</span>}
        {link && (
          <Link
            href={link.href}
            className={cn(
              "mt-auto pt-2 font-semibold underline-offset-4 hover:underline",
              highlight ? "text-ink underline" : "text-pitch",
            )}
          >
            {link.label}
          </Link>
        )}
      </dd>
    </div>
  );
}

export function StatCardSkeleton() {
  return <Skeleton className="h-40" />;
}

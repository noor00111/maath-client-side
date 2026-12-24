import Link from "next/link";
import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/cn";
import { CountUp } from "./CountUp";

const plainNumber = (value: number) => value.toLocaleString("en-IN");

type StatCardProps = {
  label: string;
  value: number | string;
  format?: (value: number) => string;
  hint?: ReactNode;
  link?: { href: string; label: string };
  highlight?: boolean;
};

export function StatCard({ label, value, format = plainNumber, hint, link, highlight = false }: StatCardProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-2 rounded-3xl border-2 p-5 sm:p-6", highlight ? "border-ink bg-lime" : "border-transparent bg-white")}>
      <dt className="font-semibold text-ink-soft">{label}</dt>
      <dd className="flex flex-1 flex-col gap-2">
        <span className="text-[clamp(2rem,4vw,2.75rem)] leading-none font-bold tracking-[-0.03em] tabular-nums">
          {typeof value === "number" ? <CountUp value={value} format={format} /> : value}
        </span>
        {hint && <span className="text-sm text-ink-soft">{hint}</span>}
        {link && (
          <Link href={link.href} className="mt-auto pt-2 font-semibold underline underline-offset-4 hover:no-underline">
            {link.label}
          </Link>
        )}
      </dd>
    </div>
  );
}

export function StatCardSkeleton() {
  return <Skeleton className="h-40 rounded-3xl" />;
}

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg bg-surface px-2.5 py-1 text-sm font-medium text-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type EmptyStateProps = {
  title: string;
  message: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({ title, message, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col items-start gap-3 rounded-3xl border-2 border-dashed border-line bg-white p-6 sm:p-8",
        className,
      )}
    >
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="max-w-prose text-ink-soft">{message}</p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

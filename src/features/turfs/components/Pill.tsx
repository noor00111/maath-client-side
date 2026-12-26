import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type PillProps = ComponentProps<"button"> & { pressed: boolean };

export function Pill({ pressed, className, ...props }: PillProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        "inline-flex min-h-10 items-center rounded-xl border px-3.5 text-sm font-semibold transition-colors",
        pressed ? "border-pitch bg-pitch text-white" : "border-line bg-white text-ink hover:border-pitch hover:bg-mint",
        className,
      )}
      {...props}
    />
  );
}

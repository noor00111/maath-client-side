import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type PillProps = ComponentProps<"button"> & { pressed: boolean };

export function Pill({ pressed, className, ...props }: PillProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        "inline-flex min-h-10 items-center rounded-full border-2 px-4 text-sm font-semibold transition-colors",
        pressed ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink",
        className,
      )}
      {...props}
    />
  );
}

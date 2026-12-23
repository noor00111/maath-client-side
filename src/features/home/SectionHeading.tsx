import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  id?: string;
  title: string;
  children?: ReactNode;
  className?: string;
};

export function SectionHeading({ id, title, children, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-3", className)}>
      <h2 id={id} className="font-display font-bold tracking-[-0.025em] text-[clamp(2rem,4vw,3.5rem)] leading-[1.02] [overflow-wrap:anywhere]">
        {title}
      </h2>
      {children && <p className="max-w-xl text-lg text-ink-soft">{children}</p>}
    </div>
  );
}

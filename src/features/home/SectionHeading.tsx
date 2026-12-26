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
    <div className={cn("flex min-w-0 flex-col gap-4", className)}>
      <h2 id={id} className="title-lg">
        {title}
      </h2>
      {children && <p className="max-w-xl text-lg text-pretty opacity-75">{children}</p>}
    </div>
  );
}

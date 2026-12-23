import type { ReactNode } from "react";

export function AuthHeading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-3">
      <h1 className="font-display text-[clamp(2rem,5vw,2.75rem)] leading-[1.05] font-bold tracking-[-0.025em]">
        {title}
      </h1>
      <p className="text-lg text-ink-soft">{children}</p>
    </div>
  );
}

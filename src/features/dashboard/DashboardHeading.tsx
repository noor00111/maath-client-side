import type { ReactNode } from "react";

type DashboardHeadingProps = {
  title: ReactNode;
  description: string;
  action?: ReactNode;
};

export function DashboardHeading({ title, description, action }: DashboardHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-2">
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-bold tracking-[-0.025em] [overflow-wrap:anywhere]">
          {title}
        </h1>
        <p className="max-w-2xl text-lg text-ink-soft">{description}</p>
      </div>
      {action}
    </div>
  );
}

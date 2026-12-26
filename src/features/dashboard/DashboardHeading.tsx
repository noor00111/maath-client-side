import type { ReactNode } from "react";

type DashboardHeadingProps = {
  title: ReactNode;
  description: string;
  action?: ReactNode;
};

export function DashboardHeading({ title, description, action }: DashboardHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1.5">
        <h1 className="title-md">{title}</h1>
        <p className="max-w-2xl text-pretty text-ink-soft">{description}</p>
      </div>
      {action}
    </div>
  );
}

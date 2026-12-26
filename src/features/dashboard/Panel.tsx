import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type PanelProps = {
  title: string;
  text?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Panel({ title, text, action, children, className }: PanelProps) {
  const id = useId();

  return (
    <section aria-labelledby={id} className={cn("card flex min-w-0 flex-col gap-5 p-5 sm:p-6", className)}>
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <h2 id={id} className="title-sm">
            {title}
          </h2>
          {text && <p className="text-ink-soft">{text}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

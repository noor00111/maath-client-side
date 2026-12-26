import type { ReactNode } from "react";

export function AuthHeading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-3">
      <h1 className="title-lg">{title}</h1>
      <p className="text-lg text-ink-soft">{children}</p>
    </div>
  );
}

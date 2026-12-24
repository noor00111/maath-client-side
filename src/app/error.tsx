"use client";

import { RouteError } from "@/components/layout/RouteError";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="shell flex-1">
      <RouteError error={error} retry={retry} />
    </main>
  );
}

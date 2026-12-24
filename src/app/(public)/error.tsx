"use client";

import { RouteError } from "@/components/layout/RouteError";

export default function PublicError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="shell">
      <RouteError error={error} retry={retry} />
    </div>
  );
}

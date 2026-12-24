"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";

type RouteErrorProps = {
  error: unknown;
  retry: () => void;
};

export function RouteError({ error, retry }: RouteErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="flex max-w-2xl flex-col items-start gap-4 py-10">
      <p className="rounded-full bg-danger/10 px-3 py-1 text-sm font-semibold text-danger">Something broke</p>
      <h1 className="font-display text-[clamp(2rem,4vw,3rem)] leading-tight font-bold tracking-[-0.02em]">
        This page didn&apos;t load properly
      </h1>
      <p className="text-lg text-ink-soft">
        It&apos;s not something you did. Try again, and if it keeps happening, come back in a few minutes. Your bookings
        and payments are safe.
      </p>
      <div className="mt-2 flex flex-wrap gap-3">
        <Button size="lg" onClick={retry}>
          Try again
        </Button>
        <ButtonLink href="/" size="lg" variant="ghost">
          Go home
        </ButtonLink>
      </div>
    </div>
  );
}

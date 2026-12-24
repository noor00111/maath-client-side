"use client";

import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "motion/react";
import { useState, type ReactNode } from "react";
import { Toaster } from "sonner";
import { meKey } from "@/features/auth/useAuth";
import { errorStatus } from "@/lib/api";

function makeQueryClient() {
  const recheckAccount = (error: unknown) => {
    const status = errorStatus(error);
    const signedIn = Boolean(client.getQueryData(meKey));
    if (signedIn && (status === 401 || status === 403)) client.invalidateQueries({ queryKey: meKey });
  };

  const client: QueryClient = new QueryClient({
    queryCache: new QueryCache({ onError: recheckAccount }),
    mutationCache: new MutationCache({ onError: recheckAccount }),
    defaultOptions: {
      queries: { refetchOnWindowFocus: false },
    },
  });

  return client;
}

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(makeQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        {children}
        <Toaster position="top-center" toastOptions={{ className: "font-sans" }} />
      </MotionConfig>
    </QueryClientProvider>
  );
}

"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { getGoogleIdToken } from "@/lib/firebase";
import * as authApi from "./auth.api";
import type { User } from "./auth.types";
import { dashboardHome, redirectFromUrl } from "./redirects";

export const meKey = ["auth", "me"] as const;

export function useAuth() {
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: meKey,
    queryFn: authApi.getMe,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  return { user: data ?? null, isLoading: isPending, isError, refetch };
}

function useSignedIn() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return (user: User, greeting: string) => {
    queryClient.setQueryData(meKey, user);
    toast.success(greeting);
    router.replace(redirectFromUrl() ?? dashboardHome[user.role]);
  };
}

export function useLogin() {
  const { t } = useI18n();
  const signedIn = useSignedIn();
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (user) => signedIn(user, t.auth.welcomeBack(user.name.split(" ")[0])),
  });
}

export function useRegister() {
  const { t } = useI18n();
  const signedIn = useSignedIn();
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (user) => signedIn(user, t.auth.welcome(user.name.split(" ")[0])),
  });
}

export function useGoogleLogin() {
  const { t } = useI18n();
  const signedIn = useSignedIn();
  return useMutation({
    mutationFn: async () => authApi.loginWithGoogle(await getGoogleIdToken()),
    onSuccess: (user) => signedIn(user, t.auth.signedInAs(user.name.split(" ")[0])),
  });
}

export function useLogout() {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: authApi.logout,
    onSettled: () => {
      queryClient.setQueryData(meKey, null);
      queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== meKey[0] });
      router.replace("/");
      toast(t.auth.loggedOut);
    },
  });
}

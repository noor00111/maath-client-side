"use client";

import { Button, ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { dashboardHome } from "@/features/auth/redirects";
import { useAuth, useLogout } from "@/features/auth/useAuth";

type NavAuthProps = {
  mobile?: boolean;
  onNavigate?: () => void;
};

export function NavAuth({ mobile = false, onNavigate }: NavAuthProps) {
  const { user, isLoading } = useAuth();
  const logout = useLogout();
  const layout = mobile ? "mt-3 grid grid-cols-2 gap-2" : "flex items-center gap-2";

  if (isLoading) return <div aria-hidden="true" className={cn(layout, mobile ? "h-11" : "h-11 w-44")} />;

  if (user) {
    return (
      <div className={layout}>
        <ButtonLink href={dashboardHome[user.role]} variant="dark" onClick={onNavigate}>
          Dashboard
        </ButtonLink>
        <Button
          variant={mobile ? "outline" : "ghost"}
          disabled={logout.isPending}
          onClick={() => {
            onNavigate?.();
            logout.mutate();
          }}
        >
          Log out
        </Button>
      </div>
    );
  }

  return (
    <div className={layout}>
      <ButtonLink href="/login" variant={mobile ? "outline" : "ghost"} onClick={onNavigate}>
        Log in
      </ButtonLink>
      <ButtonLink href="/register" variant="dark" onClick={onNavigate}>
        Sign up
      </ButtonLink>
    </div>
  );
}

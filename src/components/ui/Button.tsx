import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "dark" | "outline" | "ghost" | "danger" | "ghostDanger";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "border-2 border-ink bg-lime text-ink hover:bg-lime-deep",
  dark: "bg-ink text-white hover:bg-ink-soft",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  ghost: "text-ink hover:bg-surface",
  danger: "border-2 border-danger bg-danger text-white hover:bg-danger/90",
  ghostDanger: "text-danger hover:bg-danger/10",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 py-2 text-base",
  lg: "min-h-14 px-7 py-3 text-lg",
};

type StyleProps = {
  variant?: Variant;
  size?: Size;
};

function buttonClasses({ variant = "primary", size = "md" }: StyleProps, className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full text-center font-semibold transition-colors",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonProps = ComponentProps<"button"> & StyleProps;

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size }, className)} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & StyleProps;

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses({ variant, size }, className)} {...props} />;
}

type ButtonAnchorProps = ComponentProps<"a"> & StyleProps;

export function ButtonAnchor({ variant, size, className, ...props }: ButtonAnchorProps) {
  return <a className={buttonClasses({ variant, size }, className)} {...props} />;
}

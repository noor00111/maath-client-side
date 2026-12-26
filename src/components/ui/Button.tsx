import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "lime" | "outline" | "ghost" | "danger" | "ghostDanger";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-pitch text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.18)] hover:bg-pitch-dark",
  lime: "bg-lime text-ink hover:bg-lime-deep",
  outline: "border border-line bg-white text-ink hover:border-pitch hover:bg-mint",
  ghost: "text-ink hover:bg-mint",
  danger: "bg-danger text-white hover:bg-danger/90",
  ghostDanger: "text-danger hover:bg-danger/10",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-4 py-2 text-base",
  lg: "min-h-13 px-6 py-3 text-lg",
};

type StyleProps = {
  variant?: Variant;
  size?: Size;
};

function buttonClasses({ variant = "primary", size = "md" }: StyleProps, className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-xl text-center font-semibold transition-colors",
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

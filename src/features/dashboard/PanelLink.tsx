import Link from "next/link";

export function PanelLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="-my-2 inline-flex min-h-11 items-center font-semibold text-pitch underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

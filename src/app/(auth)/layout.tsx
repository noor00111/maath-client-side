import Image from "next/image";
import type { ReactNode } from "react";
import { Logo } from "@/components/layout/Logo";
import { photos } from "@/lib/photos";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex min-w-0 flex-col px-[clamp(1rem,4vw,2.5rem)] py-6">
        <Logo />
        <main className="flex flex-1 items-center py-12">
          <div className="mx-auto w-full max-w-md">{children}</div>
        </main>
      </div>
      <div className="relative hidden overflow-hidden bg-night lg:block">
        <Image
          src={photos.nightMatch.image}
          alt=""
          fill
          preload
          placeholder="blur"
          sizes="50vw"
          className="object-cover object-[60%_center]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-night/85 via-night/20 to-transparent" />
        <p className="absolute inset-x-10 bottom-10 max-w-md text-3xl leading-tight font-bold tracking-[-0.02em] text-white">
          Free hours, paid online, approved by the owner. No phone calls.
        </p>
      </div>
    </div>
  );
}

import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Sport } from "../turf.types";
import { PitchArt } from "./PitchArt";

type TurfImageProps = {
  src?: string;
  alt: string;
  sport: Sport;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function TurfImage({ src, alt, sport, sizes, priority, className }: TurfImageProps) {
  if (!src) return <PitchArt sport={sport} className={cn("h-full", className)} />;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={priority}
      unoptimized={src.startsWith("http")}
      className={cn("object-cover", className)}
    />
  );
}

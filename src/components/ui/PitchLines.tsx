import { cn } from "@/lib/cn";

export function PitchLines({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={cn("pointer-events-none absolute inset-0 h-full w-full text-white/10", className)}
    >
      <path d="M30 30h1140v540H30zM600 30v540M30 170h170v260H30M1170 170h-170v260h170M200 245a70 70 0 0 1 0 110M1000 245a70 70 0 0 0 0 110" />
      <circle cx="600" cy="300" r="95" />
    </svg>
  );
}

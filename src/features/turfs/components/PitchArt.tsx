import { cn } from "@/lib/cn";
import type { Sport } from "../turf.types";

const tones: Record<Sport, string> = {
  football: "bg-pitch text-white",
  cricket: "bg-sage-soft text-ink",
  badminton: "bg-pitch-deep text-lime",
  basketball: "bg-lime text-ink",
};

function Lines({ sport }: { sport: Sport }) {
  switch (sport) {
    case "football":
      return (
        <>
          <rect x="10" y="10" width="140" height="80" rx="2" />
          <line x1="80" y1="10" x2="80" y2="90" />
          <circle cx="80" cy="50" r="13" />
          <rect x="10" y="30" width="18" height="40" />
          <rect x="132" y="30" width="18" height="40" />
        </>
      );
    case "cricket":
      return (
        <>
          <ellipse cx="80" cy="50" rx="70" ry="42" />
          <ellipse cx="80" cy="50" rx="36" ry="22" strokeDasharray="3 4" />
          <rect x="72" y="34" width="16" height="32" />
          <line x1="70" y1="39" x2="90" y2="39" />
          <line x1="70" y1="61" x2="90" y2="61" />
        </>
      );
    case "badminton":
      return (
        <>
          <rect x="22" y="14" width="116" height="72" />
          <line x1="22" y1="20" x2="138" y2="20" />
          <line x1="22" y1="80" x2="138" y2="80" />
          <line x1="80" y1="10" x2="80" y2="90" strokeWidth="3" />
          <line x1="62" y1="14" x2="62" y2="86" />
          <line x1="98" y1="14" x2="98" y2="86" />
          <line x1="22" y1="50" x2="62" y2="50" />
          <line x1="98" y1="50" x2="138" y2="50" />
        </>
      );
    case "basketball":
      return (
        <>
          <rect x="10" y="10" width="140" height="80" rx="2" />
          <line x1="80" y1="10" x2="80" y2="90" />
          <circle cx="80" cy="50" r="11" />
          <rect x="10" y="36" width="24" height="28" />
          <rect x="126" y="36" width="24" height="28" />
          <path d="M10 18a40 32 0 0 1 0 64" />
          <path d="M150 18a40 32 0 0 0 0 64" />
        </>
      );
  }
}

export function PitchArt({ sport, className }: { sport: Sport; className?: string }) {
  return (
    <div className={cn("grid place-items-center overflow-hidden", tones[sport], className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 160 100"
        className="h-full w-full p-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <Lines sport={sport} />
      </svg>
    </div>
  );
}

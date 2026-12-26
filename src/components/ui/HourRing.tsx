import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const hours = Array.from({ length: 24 }, (_, hour) => hour);

function point(hour: number) {
  const angle = ((hour / 24) * 360 + 90) * (Math.PI / 180);
  return { cx: (50 + 44 * Math.cos(angle)).toFixed(2), cy: (50 + 44 * Math.sin(angle)).toFixed(2) };
}

export function HourRing({ hour, children, className }: { hour: number; children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative grid aspect-square place-items-center", className)}>
      <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        {hours.map((item) => (
          <circle
            key={item}
            {...point(item)}
            r={item === hour ? 4.5 : 1.4}
            className={item === hour ? "fill-lime" : "fill-white/40"}
          />
        ))}
      </svg>
      <div className="relative text-center">{children}</div>
    </div>
  );
}

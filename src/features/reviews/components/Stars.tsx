import { useI18n } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

const STARS = [1, 2, 3, 4, 5];

export function StarIcon({ filled, className }: { filled: boolean; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={cn("size-5", filled ? "text-sun" : "text-ink-soft/50", className)}
    >
      <path
        d="M10 1.8l2.5 5.2 5.7.7-4.2 3.9 1.1 5.6L10 14.4l-5.1 2.8 1.1-5.6-4.2-3.9 5.7-.7z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type StarsProps = {
  rating: number;
  size?: "sm" | "md";
  className?: string;
};

export function Stars({ rating, size = "md", className }: StarsProps) {
  const { t, f } = useI18n();
  const filled = Math.round(rating);
  const label = Number.isInteger(rating) ? f.num(rating) : f.rating(rating);

  return (
    <span
      role="img"
      aria-label={t.reviews.outOfFive(label)}
      className={cn("inline-flex items-center gap-0.5", className)}
    >
      {STARS.map((star) => (
        <StarIcon key={star} filled={star <= filled} className={size === "sm" ? "size-4" : "size-5"} />
      ))}
    </span>
  );
}

export function RatingSummary({ ratingAvg, reviewCount }: { ratingAvg: number; reviewCount: number }) {
  const { f, count } = useI18n();
  if (reviewCount === 0) return null;
  return (
    <span className="inline-flex items-center gap-1.5">
      <StarIcon filled className="size-4" />
      <span className="font-semibold">{f.rating(ratingAvg)}</span>
      <span className="text-ink-soft">({count("review", reviewCount)})</span>
    </span>
  );
}

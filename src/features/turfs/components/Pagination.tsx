import Link from "next/link";
import { cn } from "@/lib/cn";

type PaginationProps = {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
};

function pageList(page: number, totalPages: number) {
  const pages = new Set([1, totalPages, page - 1, page, page + 1]);
  const sorted = [...pages].filter((item) => item >= 1 && item <= totalPages).sort((a, b) => a - b);

  return sorted.flatMap((item, index) => (index > 0 && item - sorted[index - 1] > 1 ? ["gap", item] : [item]));
}

const base = "inline-flex size-11 items-center justify-center rounded-full font-semibold transition-colors";

export function Pagination({ page, totalPages, hrefFor }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pages" className="flex flex-wrap items-center justify-center gap-1.5">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} className={cn(base, "w-auto px-4 hover:bg-white")}>
          Previous
        </Link>
      ) : (
        <span className={cn(base, "w-auto px-4 text-ink-soft/50")}>Previous</span>
      )}
      {pageList(page, totalPages).map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} aria-hidden="true" className="px-1 text-ink-soft">
            …
          </span>
        ) : (
          <Link
            key={item}
            href={hrefFor(item as number)}
            aria-current={item === page ? "page" : undefined}
            aria-label={`Page ${item}`}
            className={cn(base, item === page ? "bg-ink text-white" : "hover:bg-white")}
          >
            {item}
          </Link>
        ),
      )}
      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} className={cn(base, "w-auto px-4 hover:bg-white")}>
          Next
        </Link>
      ) : (
        <span className={cn(base, "w-auto px-4 text-ink-soft/50")}>Next</span>
      )}
    </nav>
  );
}

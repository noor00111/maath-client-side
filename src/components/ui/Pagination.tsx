import Link from "next/link";
import { useI18n } from "@/i18n/LanguageProvider";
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

const base = "inline-flex size-11 items-center justify-center rounded-xl font-semibold transition-colors";

export function Pagination({ page, totalPages, hrefFor }: PaginationProps) {
  const { t, f } = useI18n();
  if (totalPages <= 1) return null;

  return (
    <nav aria-label={t.common.pages} className="flex flex-wrap items-center justify-center gap-1.5">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} className={cn(base, "w-auto px-4 hover:bg-mint")}>
          {t.common.previous}
        </Link>
      ) : (
        <span className={cn(base, "w-auto px-4 text-ink-soft/50")}>{t.common.previous}</span>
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
            aria-label={t.common.pageNumber(f.num(item as number))}
            className={cn(base, item === page ? "bg-pitch text-white" : "hover:bg-mint")}
          >
            {f.num(item as number)}
          </Link>
        ),
      )}
      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} className={cn(base, "w-auto px-4 hover:bg-mint")}>
          {t.common.next}
        </Link>
      ) : (
        <span className={cn(base, "w-auto px-4 text-ink-soft/50")}>{t.common.next}</span>
      )}
    </nav>
  );
}

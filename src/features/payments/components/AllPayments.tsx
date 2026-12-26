"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useI18n } from "@/i18n/LanguageProvider";
import { useAppPath } from "@/i18n/useAppPath";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { Pagination } from "@/components/ui/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import type { PaymentStatus } from "@/features/bookings/booking.types";
import { DashboardHeading } from "@/features/dashboard/DashboardHeading";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import { paymentStatuses, refundDue } from "../payment.options";
import type { AdminPayment, PaymentFilters } from "../payment.types";
import { useAllPayments } from "../usePayments";

type Tab = { label: string; status?: PaymentStatus; refundDue?: boolean };

const tones: Record<PaymentStatus, string> = {
  VALID: "bg-mint text-ink",
  INITIATED: "bg-surface text-ink",
  FAILED: "bg-danger/10 text-danger",
  CANCELLED: "bg-surface text-ink-soft",
};

function readStatus(value: string | null) {
  return paymentStatuses.find((status) => status === value);
}

function PaymentRow({ payment }: { payment: AdminPayment }) {
  const { t, f } = useI18n();
  const owed = refundDue(payment.status, payment.booking.status);

  return (
    <li className="card flex flex-col gap-4 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-2xl font-bold tabular-nums">{f.taka(payment.amount)}</p>
          <p className="text-ink-soft [overflow-wrap:anywhere]">{payment.method ?? t.payments.noMethod}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {owed && (
            <span className="rounded-full border border-danger px-3 py-1 text-sm font-semibold text-danger">
              {t.payments.refundDue}
            </span>
          )}
          <span className={cn("rounded-full px-3 py-1 text-sm font-semibold", tones[payment.status])}>
            {t.paymentStatus[payment.status]}
          </span>
        </div>
      </div>

      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-3">
        <div className="min-w-0">
          <dt className="text-sm text-ink-soft">{t.booking.player}</dt>
          <dd className="font-semibold [overflow-wrap:anywhere]">{payment.player.name}</dd>
          <dd className="text-sm text-ink-soft [overflow-wrap:anywhere]">{payment.player.email}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-sm text-ink-soft">{t.payments.booking}</dt>
          <dd className="font-semibold [overflow-wrap:anywhere]">
            <Link href={`/turfs/${payment.booking.turf.slug}`} className="hover:underline hover:underline-offset-4">
              {payment.booking.turf.name}
            </Link>
          </dd>
          <dd className="text-sm text-ink-soft">
            {f.day(payment.booking.bookingDate)}, {f.hourRange(payment.booking.startHour)} ·{" "}
            {t.bookingStatus[payment.booking.status]}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-sm text-ink-soft">{t.payments.transaction}</dt>
          <dd className="font-mono text-sm [overflow-wrap:anywhere]">{payment.tranId}</dd>
          <dd className="text-sm text-ink-soft">
            {payment.paidAt
              ? t.payments.paidAt(f.dateTime(payment.paidAt))
              : t.payments.startedAt(f.dateTime(payment.createdAt))}
          </dd>
        </div>
      </dl>
    </li>
  );
}

export function AllPayments() {
  const { t, f, count } = useI18n();
  const searchParams = useSearchParams();
  const pathname = useAppPath();
  const owedOnly = searchParams.get("refundDue") === "true";
  const status = owedOnly ? undefined : readStatus(searchParams.get("status"));
  const pageParam = Number(searchParams.get("page"));
  const page = Number.isInteger(pageParam) && pageParam > 1 ? pageParam : 1;
  const filters: PaymentFilters = { status, refundDue: owedOnly, page };
  const { data, isPending, isError, error, refetch, isPlaceholderData } = useAllPayments(filters);

  const hrefFor = (next: Partial<PaymentFilters>) => {
    const params = new URLSearchParams();
    if (next.refundDue) params.set("refundDue", "true");
    else if (next.status) params.set("status", next.status);
    if (next.page && next.page > 1) params.set("page", String(next.page));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  const tabs: Tab[] = [
    { label: t.booking.all },
    { label: t.paymentStatus.VALID, status: "VALID" },
    { label: t.payments.refundDue, refundDue: true },
    { label: t.paymentStatus.INITIATED, status: "INITIATED" },
    { label: t.paymentStatus.FAILED, status: "FAILED" },
    { label: t.paymentStatus.CANCELLED, status: "CANCELLED" },
  ];
  const activeTab = tabs.find((tab) => tab.status === status && Boolean(tab.refundDue) === owedOnly) ?? tabs[0];

  return (
    <div className="flex flex-col gap-8">
      <DashboardHeading title={t.payments.title} description={t.payments.text} />

      <FilterTabs
        label={t.payments.filter}
        tabs={tabs.map((tab) => ({
          label: tab.label,
          href: hrefFor({ status: tab.status, refundDue: tab.refundDue }),
          active: tab === activeTab,
        }))}
      />

      {isPending ? (
        <div aria-busy="true" aria-label={t.payments.loading} className="flex flex-col gap-4">
          <Skeleton className="h-44 rounded-2xl" />
          <Skeleton className="h-44 rounded-2xl" />
        </div>
      ) : isError ? (
        <ErrorState message={errorMessage(error, t.payments.loadFailed)} onRetry={() => refetch()} />
      ) : data.payments.length === 0 ? (
        data.meta.total > 0 ? (
          <EmptyState
            title={t.common.emptyPage}
            message={t.common.onlyPages(f.num(data.meta.totalPages))}
            action={<ButtonLink href={hrefFor(filters)}>{t.common.firstPage}</ButtonLink>}
          />
        ) : (
          <EmptyState
            title={activeTab === tabs[0] ? t.payments.empty : t.booking.nothingIn(activeTab.label)}
            message={owedOnly ? t.payments.noRefunds : t.payments.emptyText}
            action={activeTab === tabs[0] ? undefined : <ButtonLink href={pathname}>{t.payments.seeAll}</ButtonLink>}
          />
        )
      ) : (
        <>
          <p aria-live="polite" className="font-semibold">
            {count("payment", data.meta.total)}
          </p>
          <ul className={cn("flex flex-col gap-4 transition-opacity", isPlaceholderData && "opacity-60")}>
            {data.payments.map((payment) => (
              <PaymentRow key={payment.id} payment={payment} />
            ))}
          </ul>
          <Pagination
            page={page}
            totalPages={data.meta.totalPages}
            hrefFor={(next) => hrefFor({ ...filters, page: next })}
          />
        </>
      )}
    </div>
  );
}

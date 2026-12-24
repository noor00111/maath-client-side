"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { Pagination } from "@/components/ui/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { hourRange, statusLabel } from "@/features/bookings/booking.options";
import type { PaymentStatus } from "@/features/bookings/booking.types";
import { DashboardHeading } from "@/features/dashboard/DashboardHeading";
import { errorMessage } from "@/lib/api";
import { cn } from "@/lib/cn";
import { formatDateTime, formatDay } from "@/lib/dates";
import { formatTaka } from "@/lib/format";
import { paymentStatusLabel, refundDue } from "../payment.options";
import type { AdminPayment, PaymentFilters } from "../payment.types";
import { useAllPayments } from "../usePayments";

const tabs: { label: string; status?: PaymentStatus; refundDue?: boolean }[] = [
  { label: "All" },
  { label: "Paid", status: "VALID" },
  { label: "Refund due", refundDue: true },
  { label: "Started", status: "INITIATED" },
  { label: "Failed", status: "FAILED" },
  { label: "Cancelled", status: "CANCELLED" },
];

const tones: Record<PaymentStatus, string> = {
  VALID: "bg-sage-soft/45 text-ink",
  INITIATED: "bg-surface text-ink",
  FAILED: "bg-danger/10 text-danger",
  CANCELLED: "bg-surface text-ink-soft",
};

function readStatus(value: string | null) {
  return value && value in paymentStatusLabel ? (value as PaymentStatus) : undefined;
}

function PaymentRow({ payment }: { payment: AdminPayment }) {
  const owed = refundDue(payment.status, payment.booking.status);

  return (
    <li className="flex flex-col gap-4 rounded-3xl bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-2xl font-bold tracking-[-0.02em] tabular-nums">{formatTaka(payment.amount)}</p>
          <p className="text-ink-soft [overflow-wrap:anywhere]">{payment.method ?? "No method yet"}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {owed && (
            <span className="rounded-full border-2 border-danger px-3 py-0.5 text-sm font-semibold text-danger">Refund due</span>
          )}
          <span className={cn("rounded-full px-3 py-1 text-sm font-semibold", tones[payment.status])}>
            {paymentStatusLabel[payment.status]}
          </span>
        </div>
      </div>

      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-3">
        <div className="min-w-0">
          <dt className="text-sm text-ink-soft">Player</dt>
          <dd className="font-semibold [overflow-wrap:anywhere]">{payment.player.name}</dd>
          <dd className="text-sm text-ink-soft [overflow-wrap:anywhere]">{payment.player.email}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-sm text-ink-soft">Booking</dt>
          <dd className="font-semibold [overflow-wrap:anywhere]">
            <Link href={`/turfs/${payment.booking.turf.slug}`} className="hover:underline hover:underline-offset-4">
              {payment.booking.turf.name}
            </Link>
          </dd>
          <dd className="text-sm text-ink-soft">
            {formatDay(payment.booking.bookingDate)}, {hourRange(payment.booking.startHour)}.{" "}
            {statusLabel[payment.booking.status]}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-sm text-ink-soft">Transaction</dt>
          <dd className="font-mono text-sm [overflow-wrap:anywhere]">{payment.tranId}</dd>
          <dd className="text-sm text-ink-soft">
            {payment.paidAt ? `Paid ${formatDateTime(payment.paidAt)}` : `Started ${formatDateTime(payment.createdAt)}`}
          </dd>
        </div>
      </dl>
    </li>
  );
}

export function AllPayments() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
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

  const activeTab = tabs.find((tab) => tab.status === status && Boolean(tab.refundDue) === owedOnly) ?? tabs[0];

  return (
    <div className="flex flex-col gap-8">
      <DashboardHeading
        title="Payments"
        description="Every SSLCommerz payment, checked by the server before a booking counts as paid. Refund due means the player paid but won't play."
      />

      <FilterTabs
        label="Filter payments"
        tabs={tabs.map((tab) => ({
          label: tab.label,
          href: hrefFor({ status: tab.status, refundDue: tab.refundDue }),
          active: tab === activeTab,
        }))}
      />

      {isPending ? (
        <div aria-busy="true" aria-label="Loading payments" className="flex flex-col gap-4">
          <Skeleton className="h-44 rounded-3xl" />
          <Skeleton className="h-44 rounded-3xl" />
        </div>
      ) : isError ? (
        <ErrorState message={errorMessage(error, "We couldn't load the payments.")} onRetry={() => refetch()} />
      ) : data.payments.length === 0 ? (
        data.meta.total > 0 ? (
          <EmptyState
            title="This page is empty"
            message={`There are only ${data.meta.totalPages} pages.`}
            action={<ButtonLink href={hrefFor(filters)}>Go to the first page</ButtonLink>}
          />
        ) : (
          <EmptyState
            title={activeTab === tabs[0] ? "No payments yet" : `Nothing in “${activeTab.label}”`}
            message={
              owedOnly ? "Nobody is waiting for money back." : "Payments show up here when players press Pay on a held booking."
            }
            action={activeTab === tabs[0] ? undefined : <ButtonLink href={pathname}>See all payments</ButtonLink>}
          />
        )
      ) : (
        <>
          <p aria-live="polite" className="font-semibold">
            {data.meta.total} {data.meta.total === 1 ? "payment" : "payments"}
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

"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import * as paymentsApi from "./payments.api";
import type { PaymentFilters } from "./payment.types";

export function useAllPayments(filters: PaymentFilters) {
  return useQuery({
    queryKey: ["payments", filters],
    queryFn: () => paymentsApi.listPayments(filters),
    placeholderData: keepPreviousData,
  });
}

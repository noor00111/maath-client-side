"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { bookingKeys } from "@/features/bookings/useBookings";
import { errorStatus } from "@/lib/api";
import * as paymentsApi from "./payments.api";

export function usePay() {
  const queryClient = useQueryClient();
  const pay = useMutation({
    mutationFn: paymentsApi.startPayment,
    onSuccess: (url) => window.location.assign(url),
    onError: (error) => {
      if (errorStatus(error) === 409) queryClient.invalidateQueries({ queryKey: bookingKeys.all });
    },
  });

  const { reset } = pay;
  useEffect(() => {
    const backFromGateway = (event: PageTransitionEvent) => {
      if (event.persisted) reset();
    };
    window.addEventListener("pageshow", backFromGateway);
    return () => window.removeEventListener("pageshow", backFromGateway);
  }, [reset]);

  return pay;
}

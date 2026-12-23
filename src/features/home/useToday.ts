import { useSyncExternalStore } from "react";

const dhakaDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" });

function subscribe() {
  return () => {};
}

function getToday() {
  return dhakaDate.format(new Date());
}

function getServerToday() {
  return null;
}

export function useToday() {
  return useSyncExternalStore(subscribe, getToday, getServerToday);
}

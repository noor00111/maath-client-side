const HOUR_MS = 60 * 60 * 1000;

const dayFormat = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const weekdayFormat = new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone: "UTC" });
const monthFormat = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });
const timeFormat = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Dhaka" });
const dhakaDayFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "Asia/Dhaka" });

function utcDay(date: string) {
  return new Date(`${date.slice(0, 10)}T00:00:00Z`);
}

export function isDateText(value: string | null): value is string {
  return Boolean(value && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(utcDay(value).getTime()));
}

export function addDays(date: string, days: number) {
  const day = utcDay(date);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}

export function nextDays(today: string, count: number) {
  return Array.from({ length: count }, (_, offset) => addDays(today, offset));
}

export function formatDay(date: string) {
  return dayFormat.format(utcDay(date));
}

export function dayParts(date: string) {
  const day = utcDay(date);
  return { weekday: weekdayFormat.format(day), day: day.getUTCDate(), month: monthFormat.format(day) };
}

export function formatTime(iso: string) {
  return timeFormat.format(new Date(iso));
}

export function formatDateTime(iso: string) {
  const moment = new Date(iso);
  return `${dhakaDayFormat.format(moment)}, ${timeFormat.format(moment)}`;
}

export function slotHasEnded(date: string, hour: number, now = Date.now()) {
  return utcDay(date).getTime() + (hour + 1 - 6) * HOUR_MS <= now;
}

const monthLongFormat = new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "UTC" });
const monthShortFormat = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });

export function formatMonth(month: string, style: "long" | "short" = "long") {
  const day = utcDay(`${month}-01`);
  return (style === "long" ? monthLongFormat : monthShortFormat).format(day);
}

const fullDateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Dhaka" });

export function formatDate(iso: string) {
  return fullDateFormat.format(new Date(iso));
}

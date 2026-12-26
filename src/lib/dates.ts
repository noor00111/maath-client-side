const HOUR_MS = 60 * 60 * 1000;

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

export function slotHasEnded(date: string, hour: number, now = Date.now()) {
  return utcDay(date).getTime() + (hour + 1 - 6) * HOUR_MS <= now;
}

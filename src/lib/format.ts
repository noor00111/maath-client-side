export function formatTaka(amount: number) {
  return `৳${amount.toLocaleString("en-IN")}`;
}

export function formatHour(hour: number) {
  const suffix = hour < 12 ? "AM" : "PM";
  const twelveHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${twelveHour} ${suffix}`;
}

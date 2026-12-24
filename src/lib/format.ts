export function formatTaka(amount: number) {
  return `৳${amount.toLocaleString("en-IN")}`;
}

export function formatHour(hour: number) {
  const suffix = hour < 12 ? "AM" : "PM";
  const twelveHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${twelveHour} ${suffix}`;
}

export function formatTakaShort(amount: number) {
  if (amount < 1000) return `৳${amount}`;
  const thousands = amount / 1000;
  return `৳${Number.isInteger(thousands) ? thousands : thousands.toFixed(1)}k`;
}

export function plural(count: number, word: string, many = `${word}s`) {
  return `${count.toLocaleString("en-IN")} ${count === 1 ? word : many}`;
}

import type { Lang } from "./config";

const DHAKA = "Asia/Dhaka";
const locales = {
  en: { number: "en-IN", date: "en-GB" },
  bn: { number: "bn-BD", date: "bn-BD" },
} as const;

function utcDay(date: string) {
  return new Date(`${date.slice(0, 10)}T00:00:00Z`);
}

function banglaPeriod(hour: number) {
  if (hour < 4) return "রাত";
  if (hour < 6) return "ভোর";
  if (hour < 12) return "সকাল";
  if (hour < 16) return "দুপুর";
  if (hour < 18) return "বিকাল";
  if (hour < 20) return "সন্ধ্যা";
  return "রাত";
}

function dhakaClock(iso: string) {
  const moment = new Date(new Date(iso).getTime() + 6 * 60 * 60 * 1000);
  return { hour: moment.getUTCHours(), minute: moment.getUTCMinutes() };
}

export function makeFormat(lang: Lang) {
  const locale = locales[lang];
  const number = new Intl.NumberFormat(locale.number);
  const twoDigits = new Intl.NumberFormat(locale.number, { minimumIntegerDigits: 2 });
  const oneDecimal = new Intl.NumberFormat(locale.number, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const upToOneDecimal = new Intl.NumberFormat(locale.number, { maximumFractionDigits: 1 });

  const dateFormat = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale.date, options);
  const shortDay = dateFormat({ weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  const longDay = dateFormat({ weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
  const weekday = dateFormat({ weekday: "short", timeZone: "UTC" });
  const monthShort = dateFormat({ month: "short", timeZone: "UTC" });
  const monthLong = dateFormat({ month: "long", timeZone: "UTC" });
  const dayAndMonth = dateFormat({ day: "numeric", month: "short", timeZone: DHAKA });
  const fullDate = dateFormat({ day: "numeric", month: "short", year: "numeric", timeZone: DHAKA });

  const num = (value: number) => number.format(value);
  const clockHour = (hour: number) => num(hour % 12 === 0 ? 12 : hour % 12);

  const hour = (value: number) => {
    const inDay = value % 24;
    if (lang === "bn") return `${banglaPeriod(inDay)} ${clockHour(inDay)}টা`;
    return `${clockHour(inDay)} ${inDay < 12 ? "AM" : "PM"}`;
  };

  const closing = (value: number) => (value === 24 && lang === "en" ? "Midnight" : hour(value));

  const time = (iso: string) => {
    const clock = dhakaClock(iso);
    const text = `${clockHour(clock.hour)}:${twoDigits.format(clock.minute)}`;
    return lang === "bn" ? `${banglaPeriod(clock.hour)} ${text}` : `${text} ${clock.hour < 12 ? "AM" : "PM"}`;
  };

  return {
    num,
    clockHour,
    hour,
    closing,
    time,
    rating: (value: number) => oneDecimal.format(value),
    taka: (amount: number) => `৳${num(amount)}`,
    takaShort: (amount: number) => {
      if (amount < 1000) return `৳${num(amount)}`;
      return `৳${upToOneDecimal.format(amount / 1000)}${lang === "bn" ? "\u00a0হাজার" : "k"}`;
    },
    hourRange: (start: number) => {
      if (lang === "en") return `${hour(start)} to ${closing(start + 1)}`;
      const samePeriod = banglaPeriod(start) === banglaPeriod((start + 1) % 24);
      return samePeriod ? `${hour(start)} থেকে ${clockHour(start + 1)}টা` : `${hour(start)} থেকে ${hour(start + 1)}`;
    },
    openHours: (open: number, close: number) => `${hour(open)} ${lang === "bn" ? "থেকে" : "to"} ${closing(close)}`,
    timer: (seconds: number) => `${num(Math.floor(seconds / 60))}:${twoDigits.format(seconds % 60)}`,
    day: (date: string) => shortDay.format(utcDay(date)),
    dayLong: (date: string) => longDay.format(utcDay(date)),
    dayParts: (date: string) => {
      const day = utcDay(date);
      return { weekday: weekday.format(day), day: num(day.getUTCDate()), month: monthShort.format(day) };
    },
    month: (month: string, style: "long" | "short" = "long") =>
      (style === "long" ? monthLong : monthShort).format(utcDay(`${month}-01`)),
    year: (month: string) =>
      new Intl.NumberFormat(locale.number, { useGrouping: false }).format(Number(month.slice(0, 4))),
    date: (iso: string) => fullDate.format(new Date(iso)),
    dateTime: (iso: string) => `${dayAndMonth.format(new Date(iso))}, ${time(iso)}`,
  };
}

export type Format = ReturnType<typeof makeFormat>;

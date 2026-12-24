"use client";

import Form from "next/form";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { formatHour } from "@/lib/format";
import { photos } from "@/lib/photos";
import { areas, sports } from "./home.data";
import { useToday } from "@/lib/useToday";

type Option = { value: string; label: string };

const hours = Array.from({ length: 17 }, (_, index) => index + 6);

const sportOptions: Option[] = [
  ...sports.map((sport) => ({ value: sport.value, label: sport.label.toLowerCase() })),
  { value: "", label: "any sport" },
];

const areaOptions: Option[] = [...areas.map((area) => ({ value: area, label: area })), { value: "", label: "any area" }];

const hourOptions: Option[] = [
  ...hours.map((hour) => ({ value: String(hour), label: formatHour(hour) })),
  { value: "", label: "any time" },
];

const examples = [
  { sport: "football", area: "Dhanmondi" },
  { sport: "cricket", area: "Mirpur" },
  { sport: "badminton", area: "Uttara" },
  { sport: "basketball", area: "Gulshan" },
];

const dayLabel = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

function dateOptions(today: string | null): Option[] {
  if (!today) return [{ value: "", label: "today" }];

  const start = new Date(`${today}T00:00:00Z`);
  return Array.from({ length: 7 }, (_, offset) => {
    const day = new Date(start);
    day.setUTCDate(start.getUTCDate() + offset);
    const value = day.toISOString().slice(0, 10);
    const label = offset === 0 ? "today" : offset === 1 ? "tomorrow" : `on ${dayLabel.format(day)}`;
    return { value, label };
  });
}

type WordProps = {
  name: string;
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
};

function SentenceWord({ name, label, options, value, onChange }: WordProps) {
  const current = options.find((option) => option.value === value) ?? options[0];

  return (
    <label className="relative inline-flex cursor-pointer items-baseline gap-[0.12em] rounded-[0.12em] text-lime underline decoration-lime/45 decoration-[0.06em] underline-offset-[0.14em] transition-colors hover:decoration-lime has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-lime">
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="relative inline-grid overflow-hidden pb-[0.08em]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={current.label}
            initial={{ y: "80%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-80%", opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="whitespace-nowrap"
          >
            {current.label}
          </motion.span>
        </AnimatePresence>
      </span>
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-[0.38em] shrink-0 self-center">
        <path d="M4 7l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="3" />
      </svg>
      <select
        name={value ? name : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="absolute inset-0 cursor-pointer appearance-none opacity-0"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

type HourStripProps = {
  value: string;
  onChange: (value: string) => void;
};

function HourStrip({ value, onChange }: HourStripProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const instant = firstRun.current || reduceMotion;
    firstRun.current = false;
    const list = listRef.current;
    const selected = list?.querySelector<HTMLElement>("[aria-pressed='true']");
    if (!list || !selected) return;
    list.scrollTo({
      left: selected.offsetLeft - list.clientWidth / 2 + selected.offsetWidth / 2,
      behavior: instant ? "auto" : "smooth",
    });
  }, [value, reduceMotion]);

  return (
    <div role="group" aria-label="Time" className="relative">
      <div
        ref={listRef}
        className="flex snap-x gap-1 overflow-x-auto [scrollbar-width:none]"
      >
        {hours.map((hour) => {
          const selected = value === String(hour);
          return (
            <button
              key={hour}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(String(hour))}
              className={cn(
                "relative h-10 min-w-[4.25rem] shrink-0 snap-center rounded-full px-2 text-sm font-medium transition-colors",
                selected ? "text-ink" : "text-white/65 hover:text-white",
              )}
            >
              {selected && (
                <motion.span
                  layoutId="hour-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  className="absolute inset-0 rounded-full bg-lime"
                />
              )}
              <span className="relative">{formatHour(hour)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SentenceHero() {
  const today = useToday();
  const reduceMotion = useReducedMotion();
  const [touched, setTouched] = useState(false);
  const [sport, setSport] = useState(examples[0].sport);
  const [area, setArea] = useState(examples[0].area);
  const [date, setDate] = useState("");
  const [hour, setHour] = useState("20");

  const dates = dateOptions(today);
  const selectedDate = dates.some((option) => option.value === date) ? date : dates[0].value;
  const isNight = hour === "" || Number(hour) >= 17;

  useEffect(() => {
    if (touched || reduceMotion) return;

    let index = 0;
    const timer = setInterval(() => {
      index = (index + 1) % examples.length;
      setSport(examples[index].sport);
      setArea(examples[index].area);
    }, 2800);

    return () => clearInterval(timer);
  }, [touched, reduceMotion]);

  const stopExamples = () => setTouched(true);

  return (
    <section id="top" className="scroll-mt-24 bg-night text-white">
      <Form
        action="/turfs"
        className="shell grid grid-cols-[minmax(0,1fr)] items-center gap-x-14 gap-y-10 pt-8 pb-12 md:pt-14 md:pb-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
        onPointerDown={stopExamples}
        onFocus={stopExamples}
        onKeyDown={stopExamples}
      >
        <h1 className="sr-only">Book a turf or court in Dhaka by the hour</h1>

        <div className="flex min-w-0 flex-col items-start gap-7">
          <fieldset className="w-full min-w-0">
            <legend className="sr-only">What do you want to book?</legend>
            <p className="font-display text-[clamp(1.5rem,8.4vw,3rem)] leading-[1.12] font-bold tracking-[-0.03em] text-balance md:text-[clamp(3rem,6vw,4.25rem)] md:leading-[1.08] lg:text-[clamp(2.75rem,4.3vw,4.25rem)]">
              I want to play{" "}
              <SentenceWord name="sport" label="Sport" options={sportOptions} value={sport} onChange={setSport} /> in{" "}
              <SentenceWord name="area" label="Area" options={areaOptions} value={area} onChange={setArea} />{" "}
              <SentenceWord name="date" label="Day" options={dates} value={selectedDate} onChange={setDate} /> at{" "}
              <SentenceWord name="hour" label="Time" options={hourOptions} value={hour} onChange={setHour} />.
            </p>
          </fieldset>
          <p className="max-w-md text-lg text-white/75">
            Tap a lime word to change it. We show the turfs that are free then, and you pay online to hold the hour.
          </p>
          <Button type="submit" size="lg">
            Find a turf
          </Button>
        </div>

        <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl bg-ink sm:aspect-video lg:aspect-4/5 lg:max-h-[calc(100svh-9rem)]">
          <Image
            src={photos.heroDay.image}
            alt=""
            fill
            loading="eager"
            placeholder="blur"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
          <motion.div
            initial={false}
            animate={{ opacity: isNight ? 1 : 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={photos.nightMatch.image}
              alt=""
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[60%_center]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-night/60 via-transparent to-night/30" />
          </motion.div>
          <p
            aria-live="polite"
            className="absolute top-4 left-4 rounded-full bg-night/70 px-4 py-2 text-sm font-semibold backdrop-blur sm:top-5 sm:left-5"
          >
            {hour ? `${formatHour(Number(hour))} · ${isNight ? "under the lights" : "in daylight"}` : "Any time"}
          </p>
          <div className="absolute inset-x-3 bottom-3 rounded-full bg-night/75 p-1.5 backdrop-blur-md sm:inset-x-5 sm:bottom-5">
            <HourStrip value={hour} onChange={setHour} />
          </div>
        </div>
      </Form>
    </section>
  );
}

"use client";

import Form from "next/form";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { PitchLines } from "@/components/ui/PitchLines";
import { AREAS, SPORTS } from "@/features/turfs/turf.options";
import { useI18n } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";
import { nextDays } from "@/lib/dates";
import { useToday } from "@/lib/useToday";
import { dialHours, HourDial } from "./HourDial";

type Option = { value: string; label: string };

const examples = [
  { sport: "football", area: "Dhanmondi" },
  { sport: "cricket", area: "Mirpur" },
  { sport: "badminton", area: "Uttara" },
  { sport: "basketball", area: "Gulshan" },
];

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
    <label className="relative inline-flex cursor-pointer items-baseline gap-[0.12em] rounded-[0.12em] text-lime underline decoration-lime/45 decoration-[0.05em] underline-offset-[0.16em] transition-colors hover:decoration-lime has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-lime">
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="relative inline-grid overflow-hidden pt-[0.08em] pb-[0.16em]">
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
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-[0.36em] shrink-0 self-center">
        <path d="M4 7l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="3" />
      </svg>
      <select
        name={value ? name : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="absolute inset-0 cursor-pointer appearance-none bg-white text-base text-ink opacity-0"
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

export function SentenceHero() {
  const { t, f } = useI18n();
  const text = t.home.hero;
  const today = useToday();
  const reduceMotion = useReducedMotion();
  const [touched, setTouched] = useState(false);
  const [sport, setSport] = useState(examples[0].sport);
  const [area, setArea] = useState(examples[0].area);
  const [date, setDate] = useState("");
  const [hour, setHour] = useState("20");

  const dates: Option[] = today
    ? nextDays(today, 7).map((value, index) => ({
        value,
        label: index === 0 ? text.today : index === 1 ? text.tomorrow : text.onDay(f.day(value)),
      }))
    : [{ value: "", label: text.today }];

  const words = {
    sport: {
      options: [...SPORTS.map((value) => ({ value, label: text.sports[value] })), { value: "", label: text.anySport }],
      value: sport,
      onChange: setSport,
    },
    area: {
      options: [...AREAS.map((value) => ({ value, label: text.areaIn[value] })), { value: "", label: text.anyArea }],
      value: area,
      onChange: setArea,
    },
    date: {
      options: dates,
      value: dates.some((option) => option.value === date) ? date : dates[0].value,
      onChange: setDate,
    },
    hour: {
      options: [
        ...dialHours.map((value) => ({ value: String(value), label: text.atHour(f.hour(value)) })),
        { value: "", label: text.anyTime },
      ],
      value: hour,
      onChange: setHour,
    },
  };

  const isNight = hour === "" || Number(hour) >= 17;

  useEffect(() => {
    if (touched || reduceMotion) return;

    let turn = 0;
    const timer = setInterval(() => {
      turn += 1;
      const example = examples[turn % examples.length];
      setSport(example.sport);
      setArea(example.area);
      if (turn === examples.length) clearInterval(timer);
    }, 2800);

    return () => clearInterval(timer);
  }, [touched, reduceMotion]);

  const stopExamples = () => setTouched(true);

  return (
    <section id="top" className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="floodlit relative isolate overflow-hidden rounded-[1.75rem] text-white">
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 -z-10 bg-[radial-gradient(44rem_30rem_at_82%_-10%,rgb(242_240_152/0.42),transparent_70%),linear-gradient(135deg,#1f6b3f,#17532f)] transition-opacity duration-700",
            isNight ? "opacity-0" : "opacity-100",
          )}
        />
        <PitchLines className="-z-10 text-white/[0.07]" />

        <Form
          action="/turfs"
          className="mx-auto grid max-w-[84rem] grid-cols-[minmax(0,1fr)] items-center gap-x-12 gap-y-10 px-5 pt-10 pb-8 sm:px-10 lg:min-h-[min(44rem,calc(100svh-6.5rem))] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:py-10"
          onPointerDown={stopExamples}
          onFocus={stopExamples}
          onKeyDown={stopExamples}
        >
          <h1 className="sr-only">{text.heading}</h1>

          <div className="flex min-w-0 flex-col items-start gap-7">
            <fieldset className="w-full min-w-0">
              <legend className="sr-only">{text.legend}</legend>
              <p className="font-display text-[clamp(2.1rem,9.4vw,3.25rem)] leading-[1.14] font-semibold tracking-(--title-tracking) text-balance sm:text-[clamp(3rem,7vw,4.5rem)] lg:text-[clamp(3rem,4.9vw,4.75rem)]">
                {text.sentence.map((part) => {
                  if (typeof part === "string") return part;
                  const word = words[part.slot];
                  return <SentenceWord key={part.slot} name={part.slot} label={text.slots[part.slot]} {...word} />;
                })}
              </p>
            </fieldset>
            <p className="max-w-md text-lg text-pretty text-white/80">{text.text}</p>
            <Button type="submit" size="lg" variant="lime">
              {t.common.findTurf}
            </Button>
          </div>

          <HourDial value={hour} isNight={isNight} onChange={setHour} />
        </Form>
      </div>
    </section>
  );
}

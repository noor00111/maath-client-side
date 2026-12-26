"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/cn";
import type { Slot } from "../booking.types";

type DateStripProps = {
  dates: string[];
  value: string;
  onChange: (date: string) => void;
};

export function DateStrip({ dates, value, onChange }: DateStripProps) {
  const { t, f } = useI18n();
  const listRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const instant = firstRun.current || reduceMotion;
    firstRun.current = false;
    const list = listRef.current;
    const selected = list?.querySelector<HTMLElement>("[aria-pressed='true']");
    if (!list || !selected) return;
    const left = selected.offsetLeft;
    if (left < list.scrollLeft || left + selected.offsetWidth > list.scrollLeft + list.clientWidth) {
      list.scrollTo({
        left: left - list.clientWidth / 2 + selected.offsetWidth / 2,
        behavior: instant ? "auto" : "smooth",
      });
    }
  }, [value, reduceMotion]);

  return (
    <div
      ref={listRef}
      role="group"
      aria-label={t.booking.day}
      className="relative -mx-1 flex gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:thin]"
    >
      {dates.map((date, index) => {
        const parts = f.dayParts(date);
        const selected = date === value;
        const label = index === 0 ? t.common.today : index === 1 ? t.booking.tomorrowShort : parts.weekday;

        return (
          <button
            key={date}
            type="button"
            aria-pressed={selected}
            aria-label={`${index === 0 ? `${t.common.today}, ` : index === 1 ? `${t.common.tomorrow}, ` : ""}${f.day(date)}`}
            onClick={() => onChange(date)}
            className={cn(
              "flex w-15 shrink-0 flex-col items-center rounded-xl border py-2 transition-colors",
              selected ? "border-pitch bg-pitch text-white" : "border-line bg-white hover:border-pitch hover:bg-mint",
            )}
          >
            <span className={cn("text-xs font-medium", !selected && "text-ink-soft")}>{label}</span>
            <span className="text-xl leading-tight font-bold">{parts.day}</span>
            <span className={cn("text-xs", !selected && "text-ink-soft")}>{parts.month}</span>
          </button>
        );
      })}
    </div>
  );
}

type HourGridProps = {
  slots: Slot[];
  value: number | null;
  onChange: (hour: number) => void;
  label: string;
  pillId: string;
};

export function HourGrid({ slots, value, onChange, label, pillId }: HourGridProps) {
  const { t, f } = useI18n();
  const visible = slots.filter((slot) => slot.status !== "past");

  if (visible.length === 0) {
    return <p className="rounded-2xl bg-surface px-4 py-5 text-ink-soft">{t.booking.nothingLeft}</p>;
  }

  return (
    <div role="group" aria-label={label} className="grid grid-cols-3 gap-2 min-[420px]:grid-cols-4">
      {visible.map((slot) => {
        const taken = slot.status === "taken";
        const selected = !taken && slot.hour === value;

        return (
          <button
            key={slot.hour}
            type="button"
            disabled={taken}
            aria-pressed={selected}
            aria-label={taken ? t.booking.takenLabel(f.hour(slot.hour)) : f.hour(slot.hour)}
            onClick={() => onChange(slot.hour)}
            className={cn(
              "relative h-12 rounded-xl border text-sm font-semibold transition-colors",
              taken && "border-transparent bg-surface text-ink-soft/60 line-through",
              !taken && (selected ? "border-transparent" : "border-line bg-white hover:border-pitch hover:bg-mint"),
            )}
          >
            {selected && (
              <motion.span
                layoutId={pillId}
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
                className="absolute -inset-px rounded-xl border border-ink bg-lime"
              />
            )}
            <span className="relative">{f.hour(slot.hour)}</span>
          </button>
        );
      })}
    </div>
  );
}

export function HourGridSkeleton() {
  return (
    <div aria-hidden="true" className="grid grid-cols-3 gap-2 min-[420px]:grid-cols-4">
      {Array.from({ length: 8 }, (_, index) => (
        <Skeleton key={index} className="h-12 rounded-xl" />
      ))}
    </div>
  );
}

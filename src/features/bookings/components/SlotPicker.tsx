"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/cn";
import { dayParts, formatDay } from "@/lib/dates";
import { formatHour } from "@/lib/format";
import type { Slot } from "../booking.types";

type DateStripProps = {
  dates: string[];
  value: string;
  onChange: (date: string) => void;
};

export function DateStrip({ dates, value, onChange }: DateStripProps) {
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
      list.scrollTo({ left: left - list.clientWidth / 2 + selected.offsetWidth / 2, behavior: instant ? "auto" : "smooth" });
    }
  }, [value, reduceMotion]);

  return (
    <div ref={listRef} role="group" aria-label="Day" className="relative -mx-1 flex gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:thin]">
      {dates.map((date, index) => {
        const parts = dayParts(date);
        const selected = date === value;
        const label = index === 0 ? "Today" : index === 1 ? "Tmrw" : parts.weekday;

        return (
          <button
            key={date}
            type="button"
            aria-pressed={selected}
            aria-label={`${index === 0 ? "Today, " : index === 1 ? "Tomorrow, " : ""}${formatDay(date)}`}
            onClick={() => onChange(date)}
            className={cn(
              "flex w-15 shrink-0 flex-col items-center rounded-2xl border-2 py-2 transition-colors",
              selected ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink",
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
  const visible = slots.filter((slot) => slot.status !== "past");

  if (visible.length === 0) {
    return <p className="rounded-2xl bg-surface px-4 py-5 text-ink-soft">Nothing left today. Pick another day.</p>;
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
            aria-label={taken ? `${formatHour(slot.hour)}, taken` : formatHour(slot.hour)}
            onClick={() => onChange(slot.hour)}
            className={cn(
              "relative h-12 rounded-full border-2 text-sm font-semibold transition-colors",
              taken && "border-transparent bg-surface text-ink-soft/60 line-through",
              !taken && (selected ? "border-transparent" : "border-line bg-white hover:border-ink"),
            )}
          >
            {selected && (
              <motion.span
                layoutId={pillId}
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
                className="absolute -inset-0.5 rounded-full border-2 border-ink bg-lime"
              />
            )}
            <span className="relative">{formatHour(slot.hour)}</span>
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
        <Skeleton key={index} className="h-12 rounded-full" />
      ))}
    </div>
  );
}

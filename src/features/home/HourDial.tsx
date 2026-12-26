"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { useI18n } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";
import { photos } from "@/lib/photos";

export const dialHours = Array.from({ length: 17 }, (_, index) => index + 6);

const START = 120;
const STEP = 300 / (dialHours.length - 1);
const RADIUS = 44;

function place(index: number) {
  const angle = ((START + index * STEP) * Math.PI) / 180;
  return {
    left: `${(50 + RADIUS * Math.cos(angle)).toFixed(2)}%`,
    top: `${(50 + RADIUS * Math.sin(angle)).toFixed(2)}%`,
  };
}

type HourDialProps = {
  value: string;
  isNight: boolean;
  onChange: (value: string) => void;
};

export function HourDial({ value, isNight, onChange }: HourDialProps) {
  const { t, f } = useI18n();
  const text = t.home.hero;

  return (
    <div role="group" aria-label={text.dial} className="relative mx-auto aspect-square w-full max-w-[33rem]">
      <div aria-hidden="true" className="absolute inset-[6%] rounded-full border border-white/20" />

      <div className="absolute inset-[15%] overflow-hidden rounded-full bg-pitch-deep shadow-[0_0_0_8px_rgb(255_255_255/0.08),0_30px_80px_-10px_rgb(0_0_0/0.55)]">
        <Image
          src={photos.heroDay.image}
          alt=""
          fill
          loading="eager"
          placeholder="blur"
          sizes="(min-width: 1024px) 28rem, 70vw"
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
            sizes="(min-width: 1024px) 28rem, 70vw"
            className="object-cover object-[62%_center]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-t from-night/90 via-night/35 to-transparent" />
        <p
          aria-live="polite"
          className="absolute inset-x-0 bottom-[14%] flex flex-col items-center gap-1 px-6 text-center text-white"
        >
          <span className="font-display text-[clamp(1.75rem,8vw,3rem)] leading-tight font-semibold">
            {value ? f.hour(Number(value)) : text.dialAny}
          </span>
          {value && (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white/90">
              <Icon name={isNight ? "moon" : "sun"} className="size-4 text-lime" />
              {isNight ? text.nightTime : text.dayTime}
            </span>
          )}
        </p>
      </div>

      {dialHours.map((hour, index) => {
        const selected = value === String(hour);
        return (
          <button
            key={hour}
            type="button"
            aria-pressed={selected}
            aria-label={f.hour(hour)}
            onClick={() => onChange(String(hour))}
            style={place(index)}
            className={cn(
              "absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-display font-semibold transition-colors sm:size-12 sm:text-lg",
              selected
                ? "text-ink"
                : "bg-pitch-deep/80 text-white/85 ring-1 ring-white/20 hover:bg-white hover:text-ink",
            )}
          >
            {selected && (
              <motion.span
                layoutId="dial-hour"
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="absolute -inset-1 rounded-full bg-lime shadow-[0_0_36px_6px_rgb(242_240_152/0.55)]"
              />
            )}
            <span className="relative">{f.clockHour(hour)}</span>
          </button>
        );
      })}

      <button
        type="button"
        aria-pressed={value === ""}
        onClick={() => onChange("")}
        className={cn(
          "absolute bottom-[1%] left-1/2 min-h-9 -translate-x-1/2 rounded-full px-3 text-sm font-semibold whitespace-nowrap transition-colors",
          value === "" ? "bg-lime text-ink" : "text-white/80 hover:bg-white/15 hover:text-white",
        )}
      >
        {text.dialAny}
      </button>
    </div>
  );
}

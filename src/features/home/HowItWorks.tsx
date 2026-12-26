"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useI18n } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";
import { photos } from "@/lib/photos";
import { SectionHeading } from "./SectionHeading";

const statusTones = ["bg-surface text-ink", "bg-sun/25 text-ink", "bg-lime text-ink", "bg-pitch text-white"];

const slotHours = [
  { hour: 19, state: "booked" },
  { hour: 20, state: "chosen" },
  { hour: 21, state: "free" },
  { hour: 22, state: "free" },
] as const;

function Reveal({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <div
      inert={!show}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-350 ease-out motion-reduce:transition-none",
        show ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

function BookingTicket({ step }: { step: number }) {
  const { t, f } = useI18n();
  const text = t.home.how;
  const { steps } = text;
  const status = text.statuses[step];

  return (
    <div className="min-w-0 overflow-hidden card p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-soft">{text.example}</p>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={status}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className={cn("rounded-full px-3 py-1 text-sm font-semibold", statusTones[step])}
          >
            {status}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="mt-5">
        <p className="title-sm">{step === 0 ? text.searchTitle : "Banyan Arena"}</p>
        <p className="mt-1 text-ink-soft">{step === 0 ? text.searchText : text.bookedText}</p>
      </div>

      <Reveal show={step >= 1}>
        <ul className="flex gap-2" aria-label={text.hours}>
          {slotHours.map((slot) => (
            <li
              key={slot.hour}
              className={cn(
                "mt-5 flex-1 rounded-xl py-2.5 text-center text-sm font-semibold",
                slot.state === "chosen" && "bg-lime text-ink",
                slot.state === "free" && "border border-line text-ink",
                slot.state === "booked" && "bg-surface text-ink-soft line-through",
              )}
            >
              {f.clockHour(slot.hour)}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal show={step >= 2}>
        <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl bg-surface px-4 py-3">
          <div className="min-w-0">
            <p className="font-semibold">{text.paidWith}</p>
            <p className="text-sm text-ink-soft">{text.checked}</p>
          </div>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0 text-ink">
            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
          </svg>
        </div>
      </Reveal>

      <Reveal show={step >= 3}>
        <p className="mt-5 font-semibold">{text.approved}</p>
      </Reveal>

      <ol className="mt-6 grid grid-cols-4 gap-1.5" aria-label={text.progress}>
        {steps.map((item, index) => (
          <li key={item.title} className="h-1.5 overflow-hidden rounded-full bg-surface">
            <motion.span
              initial={false}
              animate={{ scaleX: index <= step ? 1 : 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="block h-full origin-left bg-pitch"
            />
            <span className="sr-only">
              {item.title}
              {index <= step ? ` ${text.done}` : ""}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function HowItWorks() {
  const { t, f } = useI18n();
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="how-title" className="shell py-16 md:py-28">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <SectionHeading id="how-title" title={t.home.how.title}>
            {t.home.how.text}
          </SectionHeading>

          <ol className="mt-10 flex flex-col gap-12 lg:mt-4 lg:gap-0">
            {t.home.how.steps.map((step, index) => (
              <motion.li
                key={step.title}
                onViewportEnter={() => setActive(index)}
                viewport={{ margin: "-49% 0px -50% 0px" }}
                className={cn(
                  "flex flex-col gap-5 transition-opacity duration-300 lg:min-h-[34svh] lg:justify-center",
                  active !== index && "lg:opacity-40",
                )}
              >
                <div className="flex items-baseline gap-4">
                  <span aria-hidden="true" className="font-display text-2xl font-semibold text-pitch">
                    {f.num(index + 1)}
                  </span>
                  <div className="min-w-0 [overflow-wrap:anywhere]">
                    <h3 className="title-md">{step.title}</h3>
                    <p className="mt-3 max-w-md text-lg text-ink-soft">{step.text}</p>
                  </div>
                </div>
                <div className="lg:hidden">
                  <BookingTicket step={index} />
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-24 flex h-[calc(100svh-8rem)] max-h-[48rem] items-center justify-center overflow-hidden rounded-2xl bg-night p-10">
            <Image
              src={photos.cornerFlag.image}
              alt=""
              fill
              placeholder="blur"
              sizes="(min-width: 1280px) 680px, 55vw"
              className="object-cover object-[42%_center]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-pitch-deep/80 to-pitch-deep/20" />
            <div className="relative w-full max-w-sm">
              <BookingTicket step={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

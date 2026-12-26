"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useI18n } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";
import { SectionHeading } from "./SectionHeading";

const HOLD_SECONDS = 30 * 60;

function Tick() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 text-sage">
      <path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("shrink-0 rounded-full px-3 py-1 text-sm font-semibold", className)}>{children}</span>;
}

function LookAroundExample() {
  const { t } = useI18n();
  const free = t.home.faq.look;

  return (
    <ul className="flex flex-col gap-3">
      {free.map((item) => (
        <li key={item} className="flex items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3">
          <span className="font-medium">{item}</span>
          <Tick />
        </li>
      ))}
      <li className="flex items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-line px-4 py-3">
        <span className="font-medium">{t.home.faq.bookHour}</span>
        <Pill className="bg-pitch text-white">{t.nav.logIn}</Pill>
      </li>
    </ul>
  );
}

function SameHourExample() {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3">
        <div className="min-w-0">
          <p className="font-semibold">{t.home.faq.sameHour.first}</p>
          <p className="text-sm text-ink-soft">{t.home.faq.sameHour.slot}</p>
        </div>
        <Pill className="bg-lime text-ink">{t.home.faq.sameHour.got}</Pill>
      </div>
      <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/60 px-4 py-3">
        <div className="min-w-0">
          <p className="font-semibold text-ink-soft line-through">{t.home.faq.sameHour.second}</p>
          <p className="text-sm text-ink-soft">{t.home.faq.sameHour.slot}</p>
        </div>
        <Pill className="bg-white text-ink">{t.home.faq.sameHour.taken}</Pill>
      </div>
      <p className="px-1 text-sm text-ink-soft">{t.home.faq.sameHour.text}</p>
    </div>
  );
}

function HoldExample() {
  const { t, f } = useI18n();
  const [left, setLeft] = useState(HOLD_SECONDS);

  useEffect(() => {
    const timer = setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-semibold">{t.home.faq.hold.slot}</p>
          <p className="text-sm text-ink-soft">{t.home.faq.hold.held}</p>
        </div>
        <p className="text-3xl font-bold tabular-nums">{f.timer(left)}</p>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface">
        <div
          className="h-full origin-left rounded-full bg-pitch transition-transform duration-1000 ease-linear"
          style={{ transform: `scaleX(${left / HOLD_SECONDS})` }}
        />
      </div>
      <div className="mt-3 flex justify-between gap-4 text-sm text-ink-soft">
        <span>{t.home.faq.hold.pay}</span>
        <span>{t.home.faq.hold.after}</span>
      </div>
    </div>
  );
}

function PayExample() {
  const { t } = useI18n();
  const steps = t.home.faq.pay;

  return (
    <ol className="flex flex-col rounded-2xl bg-white p-5">
      {steps.map((step, index) => (
        <li key={step.title} className="relative flex gap-4 pb-5 last:pb-0">
          {index < steps.length - 1 && (
            <span aria-hidden="true" className="absolute top-7 bottom-0 left-[0.6875rem] w-0.5 bg-line" />
          )}
          <span
            aria-hidden="true"
            className={cn(
              "relative mt-0.5 grid size-6 shrink-0 place-items-center rounded-full",
              index === steps.length - 1 ? "bg-lime" : "bg-mint",
            )}
          >
            <span className="size-2 rounded-full bg-ink" />
          </span>
          <div className="min-w-0">
            <p className="font-semibold">{step.title}</p>
            <p className="text-sm text-ink-soft">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function CancelExample() {
  const { t } = useI18n();
  const cases = t.home.faq.cancel;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {cases.map((item) => (
        <div key={item.when} className="flex min-w-0 flex-col gap-3 rounded-2xl bg-white p-4">
          <p className="font-semibold">{item.when}</p>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <Pill className="bg-surface text-ink">{item.from}</Pill>
            <span aria-hidden="true" className="text-ink-soft">
              {t.home.faq.then}
            </span>
            <Pill className="bg-pitch text-white">{item.to}</Pill>
          </div>
          <p className="text-sm text-ink-soft">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

const examples = [LookAroundExample, SameHourExample, HoldExample, PayExample, CancelExample];

function Answer({ index }: { index: number }) {
  const { t } = useI18n();
  const item = t.home.faq.items[index];
  const Example = examples[index];

  return (
    <>
      <p className="text-lg leading-relaxed text-ink md:text-xl">{item.answer}</p>
      <div className="mt-6 rounded-2xl bg-surface p-4 sm:p-5">
        <p className="mb-3 px-1 text-sm text-ink-soft">{t.common.example}</p>
        <Example />
      </div>
    </>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

export function Faq() {
  const { t } = useI18n();
  const [active, setActive] = useState<number | null>(0);
  const shown = active ?? 0;

  const toggle = (index: number) => {
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    setActive(active === index && !wide ? null : index);
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 bg-surface">
      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-10 py-16 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading id="faq-title" title={t.home.faq.title}>
            {t.home.faq.text}
          </SectionHeading>

          <ul className="mt-10 flex flex-col gap-2">
            {t.home.faq.items.map((item, index) => {
              const open = active === index;
              return (
                <li key={item.question} className="relative min-w-0">
                  {open && (
                    <motion.span
                      layoutId="faq-active"
                      transition={{ type: "spring", stiffness: 380, damping: 36 }}
                      className="absolute inset-0 card"
                    />
                  )}
                  <button
                    type="button"
                    id={`faq-q-${index}`}
                    aria-expanded={open}
                    aria-controls={`faq-a-${index}`}
                    onClick={() => toggle(index)}
                    className={cn(
                      "relative flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-5 text-left text-lg font-semibold transition-colors sm:px-6 md:text-xl",
                      open ? "text-ink" : "text-ink-soft hover:text-ink",
                    )}
                  >
                    <span className="relative min-w-0 [overflow-wrap:anywhere]">{item.question}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      className={cn("relative size-5 shrink-0 transition-transform lg:hidden", open && "rotate-45")}
                    >
                      <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`faq-a-${index}`}
                        role="region"
                        aria-labelledby={`faq-q-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease }}
                        className="relative overflow-hidden lg:hidden"
                      >
                        <div className="px-5 pt-2 pb-6 sm:px-6">
                          <Answer index={index} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="hidden lg:block">
          <div aria-live="polite" className="sticky top-28 card p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={shown}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease }}
              >
                <h3 className="title-md mb-5">{t.home.faq.items[shown].question}</h3>
                <Answer index={shown} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

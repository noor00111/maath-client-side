"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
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
  const free = ["Search turfs", "See free hours", "Open any turf"];

  return (
    <ul className="flex flex-col gap-3">
      {free.map((item) => (
        <li key={item} className="flex items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3">
          <span className="font-medium">{item}</span>
          <Tick />
        </li>
      ))}
      <li className="flex items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-line px-4 py-3">
        <span className="font-medium">Book an hour</span>
        <Pill className="bg-ink text-white">Log in</Pill>
      </li>
    </ul>
  );
}

function SameHourExample() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3">
        <div className="min-w-0">
          <p className="font-semibold">Team Kolabagan</p>
          <p className="text-sm text-ink-soft">Banyan Arena · Fri 26 Dec · 8 PM</p>
        </div>
        <Pill className="bg-lime text-ink">Got the hour</Pill>
      </div>
      <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/60 px-4 py-3">
        <div className="min-w-0">
          <p className="font-semibold text-ink-soft line-through">Dhanmondi Strikers</p>
          <p className="text-sm text-ink-soft">Banyan Arena · Fri 26 Dec · 8 PM</p>
        </div>
        <Pill className="bg-white text-ink">Just taken</Pill>
      </div>
      <p className="px-1 text-sm text-ink-soft">Both pressed book in the same second. Only one active booking fits.</p>
    </div>
  );
}

function formatClock(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

function HoldExample() {
  const [left, setLeft] = useState(HOLD_SECONDS);

  useEffect(() => {
    const timer = setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-semibold">Banyan Arena · 8 PM</p>
          <p className="text-sm text-ink-soft">Held for you</p>
        </div>
        <p className="text-3xl font-bold tracking-[-0.02em] tabular-nums">{formatClock(left)}</p>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface">
        <div
          className="h-full origin-left rounded-full bg-sage transition-transform duration-1000 ease-linear"
          style={{ transform: `scaleX(${left / HOLD_SECONDS})` }}
        />
      </div>
      <div className="mt-3 flex justify-between gap-4 text-sm text-ink-soft">
        <span>Pay now</span>
        <span>Then it opens again</span>
      </div>
    </div>
  );
}

function PayExample() {
  const steps = [
    { title: "You pay on SSLCommerz", text: "Card, bKash or Nagad" },
    { title: "Our server checks it", text: "Amount and transaction id" },
    { title: "Booking marked paid", text: "Only after the check passes" },
  ];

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
              index === steps.length - 1 ? "bg-lime" : "bg-surface",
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
  const cases = [
    { when: "Before you pay", from: "Held", to: "Cancelled", text: "Cancel any time. The hour opens again." },
    { when: "After you pay", from: "Paid", to: "Approved or declined", text: "The owner decides. You see it in your history." },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {cases.map((item) => (
        <div key={item.when} className="flex min-w-0 flex-col gap-3 rounded-2xl bg-white p-4">
          <p className="font-semibold">{item.when}</p>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <Pill className="bg-surface text-ink">{item.from}</Pill>
            <span aria-hidden="true" className="text-ink-soft">
              then
            </span>
            <Pill className="bg-ink text-white">{item.to}</Pill>
          </div>
          <p className="text-sm text-ink-soft">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

const questions = [
  {
    question: "Do I need an account to look around?",
    answer: "No. You can search and open any turf. You log in when you book an hour.",
    example: <LookAroundExample />,
  },
  {
    question: "What stops two teams booking the same hour?",
    answer:
      "The database allows only one active booking per turf, date and hour. If two people press book at the same moment, one gets the hour and the other is told it was just taken.",
    example: <SameHourExample />,
  },
  {
    question: "How long is an hour held while I pay?",
    answer: "30 minutes. If the payment isn't finished by then, the hour opens again for everyone.",
    example: <HoldExample />,
  },
  {
    question: "How do I pay?",
    answer:
      "Through SSLCommerz, with a card, bKash or Nagad. Your booking is marked paid only after our server checks the payment with SSLCommerz.",
    example: <PayExample />,
  },
  {
    question: "Can I cancel?",
    answer:
      "Yes, before you pay. After payment, the owner approves or declines the booking. If they decline, you'll see it in your booking history.",
    example: <CancelExample />,
  },
];

function Answer({ index }: { index: number }) {
  const item = questions[index];

  return (
    <>
      <p className="text-lg leading-relaxed text-ink md:text-xl">{item.answer}</p>
      <div className="mt-6 rounded-3xl bg-surface p-4 sm:p-5">
        <p className="mb-3 px-1 text-sm text-ink-soft">Example</p>
        {item.example}
      </div>
    </>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

export function Faq() {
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
          <SectionHeading id="faq-title" title="Questions before you book">
            Straight answers about holds, payment and cancelling.
          </SectionHeading>

          <ul className="mt-10 flex flex-col gap-2">
            {questions.map((item, index) => {
              const open = active === index;
              return (
                <li key={item.question} className="relative min-w-0">
                  {open && (
                    <motion.span
                      layoutId="faq-active"
                      transition={{ type: "spring", stiffness: 380, damping: 36 }}
                      className="absolute inset-0 rounded-3xl bg-white"
                    />
                  )}
                  <button
                    type="button"
                    id={`faq-q-${index}`}
                    aria-expanded={open}
                    aria-controls={`faq-a-${index}`}
                    onClick={() => toggle(index)}
                    className={cn(
                      "relative flex w-full items-center justify-between gap-4 rounded-3xl px-5 py-5 text-left text-lg font-semibold transition-colors sm:px-6 md:text-xl",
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
          <div aria-live="polite" className="sticky top-28 rounded-[2rem] bg-white p-10 shadow-[0_24px_60px_-28px_rgb(20_26_17/0.25)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={shown}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease }}
              >
                <h3 className="mb-5 font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.1] font-bold tracking-[-0.02em]">
                  {questions[shown].question}
                </h3>
                <Answer index={shown} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

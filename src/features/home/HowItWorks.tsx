"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/cn";
import { photos } from "@/lib/photos";
import { SectionHeading } from "./SectionHeading";

const steps = [
  { title: "Find", text: "Say what, where and when. Only turfs with that hour free show up." },
  { title: "Pick an hour", text: "Choose a free hour on the turf's day view. It is held for you for 30 minutes." },
  { title: "Pay", text: "Pay with card, bKash or Nagad through SSLCommerz. We check the payment before we confirm." },
  { title: "Play", text: "The owner approves, and the booking stays in your history with its payment status." },
];

const statuses = [
  { label: "Searching", className: "bg-surface text-ink" },
  { label: "Held for 30 min", className: "bg-sage-soft text-ink" },
  { label: "Paid", className: "bg-ink text-white" },
  { label: "Approved", className: "bg-lime text-ink" },
];

const slotHours = [
  { label: "7 PM", state: "booked" },
  { label: "8 PM", state: "chosen" },
  { label: "9 PM", state: "free" },
  { label: "10 PM", state: "free" },
] as const;

const reveal = {
  initial: { opacity: 0, height: 0 },
  animate: { opacity: 1, height: "auto" },
  exit: { opacity: 0, height: 0 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
} as const;

function BookingTicket({ step }: { step: number }) {
  const status = statuses[step];

  return (
    <motion.div
      layout
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="min-w-0 overflow-hidden rounded-3xl border border-line bg-white p-5 shadow-[0_24px_60px_-20px_rgb(20_26_17/0.25)] sm:p-7"
    >
      <motion.div layout="position" className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-soft">Example booking</p>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={status.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className={cn("rounded-full px-3 py-1 text-sm font-semibold", status.className)}
          >
            {status.label}
          </motion.span>
        </AnimatePresence>
      </motion.div>

      <motion.div layout="position" className="mt-5">
        <p className="font-display text-2xl font-bold tracking-[-0.02em]">
          {step === 0 ? "3 turfs free at 8 PM" : "Banyan Arena"}
        </p>
        <p className="mt-1 text-ink-soft">
          {step === 0 ? "Football · Dhanmondi · Fri 26 Dec" : "Dhanmondi · Fri 26 Dec · 8 PM"}
        </p>
      </motion.div>

      <AnimatePresence initial={false}>
        {step >= 1 && (
          <motion.ul key="hours" {...reveal} className="flex gap-2 overflow-hidden" aria-label="Hours">
            {slotHours.map((slot) => (
              <li
                key={slot.label}
                className={cn(
                  "mt-5 flex-1 rounded-full py-2 text-center text-sm font-semibold",
                  slot.state === "chosen" && "bg-lime text-ink",
                  slot.state === "free" && "border border-line text-ink",
                  slot.state === "booked" && "bg-surface text-ink-soft line-through",
                )}
              >
                {slot.label}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {step >= 2 && (
          <motion.div key="payment" {...reveal} className="overflow-hidden">
            <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl bg-surface px-4 py-3">
              <div className="min-w-0">
                <p className="font-semibold">৳2,000 with bKash</p>
                <p className="text-sm text-ink-soft">Checked with SSLCommerz</p>
              </div>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0 text-ink">
                <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {step >= 3 && (
          <motion.p key="approved" {...reveal} className="overflow-hidden">
            <span className="mt-5 block font-semibold">The owner approved it. See you on the pitch.</span>
          </motion.p>
        )}
      </AnimatePresence>

      <motion.ol layout="position" className="mt-6 grid grid-cols-4 gap-1.5" aria-label="Progress">
        {steps.map((item, index) => (
          <li key={item.title} className="h-1.5 overflow-hidden rounded-full bg-surface">
            <motion.span
              initial={false}
              animate={{ scaleX: index <= step ? 1 : 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="block h-full origin-left bg-ink"
            />
            <span className="sr-only">
              {item.title}
              {index <= step ? " done" : ""}
            </span>
          </li>
        ))}
      </motion.ol>
    </motion.div>
  );
}

export function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="how-title" className="shell py-16 md:py-28">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <SectionHeading id="how-title" title="From sentence to kickoff">
            One booking, four steps. Watch it change as you go.
          </SectionHeading>

          <ol className="mt-10 flex flex-col gap-12 lg:mt-4 lg:gap-0">
            {steps.map((step, index) => (
              <motion.li
                key={step.title}
                onViewportEnter={() => setActive(index)}
                viewport={{ margin: "-49% 0px -50% 0px" }}
                className={cn(
                  "flex flex-col gap-5 transition-opacity duration-300 lg:min-h-[42svh] lg:justify-center",
                  active !== index && "lg:opacity-40",
                )}
              >
                <div className="flex items-baseline gap-4">
                  <span aria-hidden="true" className="text-lg font-semibold text-sage">
                    {index + 1}
                  </span>
                  <div className="min-w-0 [overflow-wrap:anywhere]">
                    <h3 className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.05] font-bold tracking-[-0.025em]">
                      {step.title}
                    </h3>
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
          <div className="sticky top-24 flex h-[calc(100svh-8rem)] max-h-[48rem] items-center justify-center overflow-hidden rounded-3xl bg-night p-10">
            <Image
              src={photos.cornerFlag.image}
              alt=""
              fill
              placeholder="blur"
              sizes="(min-width: 1280px) 680px, 55vw"
              className="object-cover object-[42%_center]"
            />
            <div className="absolute inset-0 bg-night/30" />
            <div className="relative w-full max-w-sm">
              <BookingTicket step={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

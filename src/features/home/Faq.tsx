import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "./SectionHeading";

const questions = [
  {
    question: "Do I need an account to look around?",
    answer: "No. You can search and open any turf. You log in when you book an hour.",
  },
  {
    question: "What stops two teams booking the same hour?",
    answer:
      "The database allows only one active booking per turf, date and hour. If two people press book at the same moment, one gets the hour and the other is told it was just taken.",
  },
  {
    question: "How long is an hour held while I pay?",
    answer: "30 minutes. If the payment isn't finished by then, the hour opens again for everyone.",
  },
  {
    question: "How do I pay?",
    answer:
      "Through SSLCommerz, with a card, bKash or Nagad. Your booking is marked paid only after our server checks the payment with SSLCommerz.",
  },
  {
    question: "Can I cancel?",
    answer:
      "Yes, before you pay. After payment, the owner approves or declines the booking. If they decline, you'll see it in your booking history.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 bg-surface pt-16 md:pt-24">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading id="faq-title" title="Questions" />
        <div className="flex min-w-0 flex-col gap-3">
          {questions.map((item) => (
            <details key={item.question} className="group rounded-3xl bg-white px-6 py-5 open:pb-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [overflow-wrap:anywhere] [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="size-5 shrink-0 transition-transform group-open:rotate-45"
                >
                  <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" />
                </svg>
              </summary>
              <p className="mt-3 max-w-prose text-ink-soft">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="shell py-16 md:py-24">
        <div className="flex flex-col items-start gap-8 rounded-[2rem] bg-ink px-6 py-12 text-white sm:px-10 md:flex-row md:items-center md:justify-between md:rounded-[2.5rem] md:px-16 md:py-16">
          <p className="max-w-2xl font-display font-bold tracking-[-0.025em] text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] [overflow-wrap:anywhere]">
            Your next game is one sentence away.
          </p>
          <ButtonLink href="/#top" size="lg" className="shrink-0">
            Find a turf
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

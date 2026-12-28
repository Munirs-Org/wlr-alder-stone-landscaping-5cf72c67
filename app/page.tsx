import type { Metadata } from "next";
import HomeOverview from "./components/home-overview";

export const metadata: Metadata = {
  title: "Landscaping Company In Portland | Alder & Stone",
  description:
    "Discover landscaping company in portland with Alder & Stone Landscaping. Delivering dependable quality and verified care in Portland. Call us now.",
  keywords: ["landscaping company in portland"],
  openGraph: {
    title: "Landscaping Company In Portland | Alder & Stone",
    description:
      "Discover landscaping company in portland with Alder & Stone Landscaping. Delivering dependable quality and verified care in Portland. Call us now.",
    type: "website",
  },
};

const homeFaq = [
  {
    question: "How much does a landscaping project cost in Portland?",
    answer:
      "Most full-yard projects land between a few thousand dollars for planting and path work and larger figures for patios, retaining walls, and irrigation. We walk the property, measure it, and send a written scope with a fixed price before any work begins.",
  },
  {
    question: "How far out are you booking new work?",
    answer:
      "Design and planting work is typically scheduled two to four weeks out, and hardscape builds run longer in the spring. We give you a firm start window in writing so you can plan around it.",
  },
  {
    question: "Do you handle permits and HOA approvals?",
    answer:
      "Yes. We prepare the drawings and documentation for city permits and HOA review packets, and we track the approval timeline as part of your project schedule.",
  },
  {
    question: "What happens during the first visit?",
    answer:
      "We walk the yard with you, talk through how you want to use the space, check drainage and soil, and take measurements. You get a written scope, a fixed price, and a start window within two business days.",
  },
  {
    question: "Do you offer care after the install is finished?",
    answer:
      "We do. Seasonal maintenance covers pruning, bed refresh, irrigation checks, and paver cleaning so the work we installed keeps its shape through wet winters and dry summers.",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeOverview />

      <section
        id="faq"
        aria-labelledby="home-faq-heading"
        className="w-full scroll-mt-24 bg-[var(--color-surface-alt)] py-[clamp(72px,10vw,140px)]"
      >
        <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
          <div className="max-w-[65ch]">
            <p className="font-body text-[12px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-[var(--color-primary)]">
              Common questions
            </p>
            <h2
              id="home-faq-heading"
              className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] tracking-[-0.01em] text-[var(--color-foreground)]"
            >
              Questions We Hear Before the First Visit
            </h2>
            <p className="mt-4 font-body text-[1rem] leading-[1.65] text-[var(--color-foreground)]">
              Straight answers on cost, timing, permits, and what the first
              walkthrough actually looks like.
            </p>
          </div>

          <dl className="mt-10 border-t border-[var(--color-border)] md:mt-12">
            {homeFaq.map((item) => (
              <div
                key={item.question}
                className="grid grid-cols-1 gap-2 border-b border-[var(--color-border)] py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-10 md:py-7"
              >
                <dt className="font-display text-[1.0625rem] leading-[1.35] text-[var(--color-foreground)]">
                  {item.question}
                </dt>
                <dd className="font-body text-[0.9375rem] leading-[1.65] text-[var(--color-foreground)]">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        id="quote"
        aria-labelledby="home-cta-heading"
        className="w-full scroll-mt-24 bg-[var(--color-primary)] py-[clamp(64px,8vw,112px)]"
      >
        <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-12">
            <div className="max-w-[60ch]">
              <p className="font-body text-[12px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-[var(--color-primary-foreground)]">
                Free estimate
              </p>
              <h2
                id="home-cta-heading"
                className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] tracking-[-0.01em] text-[var(--color-primary-foreground)]"
              >
                Request a Free Landscape Quote
              </h2>
              <p className="mt-4 font-body text-[1rem] leading-[1.65] text-[var(--color-primary-foreground)]">
                Tell us about your yard and we will walk it with you, then send
                a written scope with a fixed price. Most quotes go out within
                two business days.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/contact"
                className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md bg-[var(--color-surface)] px-6 py-3 font-body text-[0.9375rem] font-medium leading-none text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface-alt)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-foreground)]"
              >
                Request a Quote
              </a>
              <a data-track-label="phone_call"
                href="tel:+15035550167"
                className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md border border-[var(--color-primary-foreground)] px-6 py-3 font-body text-[0.9375rem] font-medium leading-none text-[var(--color-primary-foreground)] transition-colors hover:bg-[var(--color-primary-foreground)] hover:text-[var(--color-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-foreground)]"
              >
                Call (503) 555-0167
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

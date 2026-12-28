"use client";

import Link from "next/link";

const FAQS = [
  {
    title: "Do you charge for the quote?",
    text: "No, the initial site visit and written proposal are free, with no obligation.",
  },
  {
    title: "Can you work with a slope?",
    text: "Yes. Terraced retaining walls and graded beds are a common reason people call us.",
  },
  {
    title: "Do you handle both design and installation?",
    text: "Yes, we plan the layout and plant list, then build it with our own crew.",
  },
  {
    title: "How long does a patio or retaining wall take?",
    text: "Most patios run several days to a week depending on size, base prep, and drainage; walls depend on length and height.",
  },
];

export default function WlrTemplatesLocalServicesQuestions() {
  const openQuote = () => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "quote", service: "Patio And Paver Installation" },
      }),
    );
  };

  return (
    <section
      id="questions-next-step"
      data-analytics-section="questions"
      className="bg-[#eae7de] pt-14 pb-14 md:pt-20 md:pb-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        {/* Side-by-side detail pair */}
        <div className="mb-12 grid max-w-[720px] grid-cols-2 gap-[2px] bg-[#f7f5ef]">
          <img
            src="/assets/images/01-brand-photo.webp"
            alt="Wet stone paver joints in the finished Portland backyard."
            loading="eager"
            decoding="sync"
            className="aspect-square w-full border border-[#d8d4c8] object-cover object-[70%_60%]"
          />
          <img
            src="/assets/images/01-brand-photo.webp"
            alt="Fern fronds in the finished planting bed of the Portland backyard."
            loading="eager"
            decoding="sync"
            className="aspect-square w-full border border-[#d8d4c8] object-cover object-[80%_40%]"
          />
        </div>

        <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]">
          Questions
        </h2>

        {/* FAQ rows */}
        <div className="mt-8">
          {FAQS.map((faq) => (
            <div
              key={faq.title}
              className="grid grid-cols-1 gap-2 border-b border-[#d8d4c8] py-6 md:grid-cols-[5fr_7fr] md:gap-8"
            >
              <h3 className="font-body text-[clamp(1.125rem,1.5vw,1.375rem)] font-medium leading-[1.25] tracking-[-0.01em] text-[#1e2a24]">
                {faq.title}
              </h3>
              <p className="font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
                {faq.text}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6">
          <Link
            href="/faq"
            className="font-body text-[15px] font-medium text-[#1e2a24] underline decoration-[#5f7a5c] decoration-1 underline-offset-[3px] transition-colors hover:text-[#5f7a5c] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c]"
          >
            View all FAQs <span aria-hidden="true">&#8594;</span>
          </Link>
        </p>

        {/* Closing band */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 border border-[#d8d4c8] bg-white p-8 md:grid-cols-2">
          <div>
            <h3 className="font-display text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-[1.25] tracking-[-0.01em] text-[#1e2a24]">
              Next Step
            </h3>
            <p className="mt-3 font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
              Tell us the address and a rough idea of what you want to change. We
              will set up a time to walk the property and follow up with a written
              scope and price. Call (503) 555-0167 or email
              hello@alderandstonelandscaping.com.
            </p>
            <button
              type="button"
              data-open-quote="quote"
              data-track-label="questions_request_quote"
              onClick={openQuote}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 font-body text-[15px] font-medium text-white transition-colors hover:bg-[#1e2a24] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c]"
            >
              Request a Free Quote
            </button>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-body text-[15px] text-[#1e2a24]">
              <a
                href="tel:+15035550167"
                data-track-label="phone_call"
                className="underline decoration-[#5f7a5c] decoration-1 underline-offset-[3px] transition-colors hover:text-[#5f7a5c] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c]"
              >
                (503) 555-0167
              </a>
              <a
                href="mailto:hello@alderandstonelandscaping.com"
                className="underline decoration-[#5f7a5c] decoration-1 underline-offset-[3px] transition-colors hover:text-[#5f7a5c] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c]"
              >
                hello@alderandstonelandscaping.com
              </a>
            </div>
          </div>

          <div>
            <img
              src="/assets/images/01-brand-photo.webp"
              alt="Before and after pair of the same Portland backyard: bare soil and cracked path on the left, stone paver patio with ferns on the right."
              loading="eager"
              decoding="sync"
              className="aspect-[3/2] w-full border border-[#d8d4c8] object-cover"
            />
            <div className="mt-3 flex items-center gap-4">
              <span className="font-body text-[13px] font-medium uppercase tracking-[0.01em] text-[#5f7a5c]">
                Before
              </span>
              <span className="font-body text-[13px] font-medium uppercase tracking-[0.01em] text-[#5f7a5c]">
                After
              </span>
            </div>
            <p className="mt-1 font-body text-[13px] leading-[1.45] text-[#1e2a24]">
              Terraced backyard, Portland.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

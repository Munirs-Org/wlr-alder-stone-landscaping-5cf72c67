"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const QUESTIONS = [
  {
    title: "Do you charge for the quote?",
    text: "No, the initial site visit and written proposal are free, with no obligation.",
  },
  {
    title: "Can you work with a slope?",
    text: "Yes. Terraced retaining walls and graded beds are one of the most common reasons people call us.",
  },
  {
    title: "Do you handle both design and installation?",
    text: "Yes, we plan the layout and plant list, then build it with our own crew.",
  },
];

export default function WlrTemplatesServicesQuestionsQuote() {
  const router = useRouter();

  const openQuote = useCallback(() => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "quote", service: "Request a Free Landscape Quote" },
      }),
    );
    window.setTimeout(() => {
      const dialog = document.querySelector('[role="dialog"]');
      if (!dialog) router.push("/contact");
    }, 220);
  }, [router]);

  return (
    <section
      id="questions-and-quote"
      data-analytics-section="questions-and-quote"
      className="w-full bg-[#f7f5ef] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        {/* Part A: questions */}
        <p className="mb-3 font-body text-[13px] font-medium uppercase tracking-[0.08em] text-[#5f7a5c]">
          Questions
        </p>
        <h2 className="m-0 mb-8 max-w-[24ch] font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]">
          Questions We Hear Before the First Visit
        </h2>

        <dl className="m-0">
          {QUESTIONS.map((item, index) => (
            <div
              key={item.title}
              className={[
                "border-b border-[#d8d4c8] py-6",
                index === 0 ? "border-t" : "",
              ].join(" ")}
            >
              <dt className="m-0 mb-2 font-display text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-[1.25] tracking-[-0.01em] text-[#1e2a24]">
                {item.title}
              </dt>
              <dd className="m-0 max-w-[68ch] font-body text-[16px] leading-[1.6] text-[#1e2a24] md:text-[clamp(1rem,1.1vw,1.0625rem)]">
                {item.text}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 font-body text-[15px] leading-[1.6]">
          <Link
            href="/faq"
            className="text-[#1e2a24] underline decoration-[#5f7a5c] underline-offset-[3px] transition-colors hover:text-[#5f7a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c]"
          >
            View all FAQs &rarr;
          </Link>
        </p>

        {/* Part B: closing band */}
        <div className="mt-14 grid grid-cols-1 overflow-hidden border border-[#d8d4c8] border-t-2 border-t-[#5f7a5c] bg-[#ffffff] md:grid-cols-2">
          {/* Left cell */}
          <div className="min-w-0 px-5 pb-7 pt-6 md:p-10">
            <p className="mb-3 font-body text-[13px] font-medium uppercase tracking-[0.08em] text-[#5f7a5c]">
              Next Step
            </p>
            <h2 className="m-0 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]">
              Request a Free Landscape Quote
            </h2>
            <p className="mb-0 mt-3 font-body text-[17px] leading-[1.6] text-[#1e2a24]">
              Ready to plan your yard?
            </p>

            <button
              type="button"
              onClick={openQuote}
              data-track-label="questions_request_quote"
              className="mt-[22px] inline-flex min-h-[48px] w-full items-center justify-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 font-body text-[15px] font-medium text-[#ffffff] transition-colors hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] md:min-h-[44px] md:w-auto"
            >
              Request a Free Quote
            </button>

            <div className="mt-[18px] flex flex-col items-start gap-1">
              <a
                href="tel:+15035550167"
                data-track-label="phone_call"
                className="font-body text-[15px] leading-[1.6] text-[#1e2a24] underline decoration-[#5f7a5c] underline-offset-[3px] transition-colors hover:text-[#5f7a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c]"
              >
                (503) 555-0167
              </a>
              <a
                href="mailto:hello@alderandstonelandscaping.com"
                className="max-w-full break-words font-body text-[15px] leading-[1.6] text-[#1e2a24] underline decoration-[#5f7a5c] underline-offset-[3px] transition-colors hover:text-[#5f7a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c]"
              >
                hello@alderandstonelandscaping.com
              </a>
            </div>
          </div>

          {/* Right cell */}
          <div className="min-w-0 border-t border-[#d8d4c8] md:border-l md:border-t-0">
            <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#d8d4c8] bg-[#eae7de]">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Side-by-side pair of photographs of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence; right, wet concrete pavers, a low stone retaining wall and ferns along a cedar fence"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-[center_45%]"
              />
            </div>
            <div className="grid grid-cols-2 bg-[#ffffff] px-[14px] py-[10px] font-body text-[13px] font-medium leading-[1.4] text-[#1e2a24]">
              <span>Before</span>
              <span>After: terraced backyard, Portland.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

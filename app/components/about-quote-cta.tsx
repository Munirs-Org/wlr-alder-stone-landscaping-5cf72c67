"use client";

import { useCallback } from "react";

export default function AboutQuoteCta() {
  const openQuoteModal = useCallback(() => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "quote", source: "about-quote-cta" },
      }),
    );
  }, []);

  return (
    <section
      id="quote-cta"
      data-analytics-section="quote-cta"
      aria-labelledby="about-quote-cta-heading"
      className="w-full border-t border-[#d8d4c8] bg-[#eae7de] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-6">
            <p className="mb-3 font-body text-[12px] font-medium uppercase leading-[1.2] tracking-[0.12em] text-[#5f7a5c]">
              Next step
            </p>
            <h2
              id="about-quote-cta-heading"
              className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]"
            >
              Request a Free Landscape{" "}
              <span className="text-[#5f7a5c]">Quote</span>
            </h2>
            <p className="mt-3 max-w-[40ch] font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
              Tell us the address and what you want to change.
            </p>
            <button
              type="button"
              onClick={openQuoteModal}
              data-open-quote="quote"
              data-track-label="about_quote_cta_request_quote"
              aria-haspopup="dialog"
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 font-body text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] active:translate-y-px disabled:opacity-60 motion-reduce:transition-none md:w-auto"
            >
              Request a Free Quote
            </button>
          </div>

          <div className="md:col-span-6">
            <div className="border border-[#d8d4c8] bg-white p-[10px] md:p-3">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Before and after of the same Portland backyard: bare soil and cracked concrete path on the left, paver patio and ferns on the right"
                loading="eager"
                decoding="sync"
                className="block aspect-[4/3] w-full border border-[#d8d4c8] object-cover object-center"
              />
              <div className="mt-2 grid grid-cols-2 gap-[2px]">
                <span className="px-1 text-left font-body text-[12px] font-medium leading-[1.2] text-[#1e2a24] md:text-[13px]">
                  Before
                </span>
                <span className="px-1 text-left font-body text-[12px] font-medium leading-[1.2] text-[#1e2a24] md:text-[13px]">
                  After
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

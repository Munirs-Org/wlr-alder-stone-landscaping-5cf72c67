"use client";

import { useCallback } from "react";

export default function ProcessClosingQuote() {
  const openQuote = useCallback(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", {
          detail: { mode: "quote", source: "process_closing_quote" },
        }),
      );
    }
  }, []);

  return (
    <section
      id="closing-quote"
      data-analytics-section="closing-quote"
      aria-labelledby="process-closing-quote-heading"
      className="w-full border-t border-[#d8d4c8] bg-[#f7f5ef] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-8 px-6 md:grid-cols-2 md:gap-16 md:px-8">
        <div className="min-w-0">
          <h2
            id="process-closing-quote-heading"
            className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]"
          >
            Request a Free Landscape Quote
          </h2>
          <p className="mt-4 max-w-[52ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
            Tell us the address, a rough idea of what you want to change, and
            whether you are thinking patio, planting, walls, irrigation, or
            ongoing care. We will walk the property and follow up with a written
            scope and price.
          </p>
          <button
            type="button"
            onClick={openQuote}
            data-open-quote="quote"
            data-track-label="closing_quote_request_quote"
            className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-[6px] border-0 bg-[#5f7a5c] px-5 py-3 font-sans text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#1e2a24] active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] motion-reduce:transition-none"
          >
            Request a Free Quote
          </button>
        </div>

        <div className="min-w-0 w-full md:justify-self-end">
          <div className="grid aspect-[8/3] w-full max-w-[560px] grid-cols-2 gap-[2px] overflow-hidden border border-[#d8d4c8] bg-[#eae7de] md:ml-auto">
            <img
              src="/assets/images/01-brand-photo.webp"
              alt="Before-and-after pair of the same Portland backyard: left, bare compacted soil and an old cracked concrete path; right, wet stone pavers, a low retaining wall, and ferns."
              loading="eager"
              decoding="sync"
              className="h-full w-full min-h-[120px] object-cover"
            />
            <img
              src="/assets/images/01-brand-photo.webp"
              alt="Before-and-after pair of the same Portland backyard: left, bare compacted soil and an old cracked concrete path; right, wet stone pavers, a low retaining wall, and ferns."
              loading="eager"
              decoding="sync"
              className="h-full w-full min-h-[120px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

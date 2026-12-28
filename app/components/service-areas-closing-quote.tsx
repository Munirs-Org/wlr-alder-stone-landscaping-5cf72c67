"use client";

import { useCallback } from "react";

export default function ServiceAreasClosingQuote() {
  const handleQuote = useCallback(() => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "quote", source: "service-areas-closing-quote" },
      })
    );
  }, []);

  return (
    <section
      id="closing-quote"
      data-analytics-section="closing-quote"
      aria-labelledby="closing-quote-heading"
      className="w-full bg-[var(--color-surface-alt,#eae7de)] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[7fr_5fr] md:gap-12">
          <div className="min-w-0">
            <h2
              id="closing-quote-heading"
              className="m-0 mb-3 font-display text-[clamp(1.75rem,8vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-balance text-[var(--color-foreground,#1e2a24)] md:text-[clamp(1.75rem,3vw,2.5rem)]"
            >
              Request a Free Landscape Quote
            </h2>
            <p className="m-0 mb-6 max-w-[50ch] font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[var(--color-foreground,#1e2a24)]">
              Send your address along with your quote request and we will tell
              you honestly whether we can serve it.
            </p>
            <button
              type="button"
              onClick={handleQuote}
              data-open-quote="quote"
              data-track-label="closing_quote_request_quote"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-[var(--color-primary,#5f7a5c)] px-5 py-3 font-body text-[15px] font-medium text-[var(--color-primary-foreground,#ffffff)] transition-colors duration-200 hover:bg-[var(--color-foreground,#1e2a24)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--color-primary,#5f7a5c)] motion-reduce:transition-none md:w-auto"
            >
              Request a Free Quote
            </button>
          </div>

          <figure className="m-0 min-w-0">
            <img
              src="/assets/images/01-brand-photo.webp"
              alt="Side-by-side pair of photographs of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence; right, a finished paver patio with stone retaining walls and native plantings."
              loading="eager"
              decoding="sync"
              className="block aspect-[16/9] w-full border border-[var(--color-border,#d8d4c8)] object-cover object-center"
            />
            <figcaption className="mt-2 flex items-center justify-between font-body text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--color-primary,#5f7a5c)]">
              <span>Before</span>
              <span>After</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

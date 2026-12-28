import React from "react";

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      id="hero"
      data-analytics-section="hero"
      aria-labelledby="service-areas-hero-heading"
      className="relative w-full bg-[#f7f5ef] py-0"
    >
      <div className="relative w-full">
        {/* Full-bleed before/after pair */}
        <div className="relative h-[320px] w-full overflow-hidden border-y border-[#d8d4c8] bg-[#eae7de] md:h-[clamp(420px,56vw,720px)]">
          <img
            src="/assets/images/01-brand-photo.webp"
            alt="Side-by-side pair of photographs of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence"
            width={2309}
            height={1732}
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-[center_45%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-[1] w-[2px] -translate-x-1/2 bg-[#f7f5ef]"
          />
        </div>

        {/* White card: static below image on phones, overlapping lower left on desktop */}
        <div className="relative z-[2] mx-6 mt-0 w-auto border border-[#d8d4c8] bg-white p-6 md:absolute md:bottom-0 md:left-8 md:mx-0 md:w-[min(440px,42%)] md:p-8">
          <div className="grid min-w-0 grid-cols-1 gap-4">
            <p className="font-body text-[12px] font-medium uppercase tracking-[0.12em] text-[#5f7a5c]">
              Portland, OR
            </p>
            <h1
              id="service-areas-hero-heading"
              className="font-display text-[clamp(2.25rem,9vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-[#1e2a24] text-balance md:text-[clamp(2.25rem,4.5vw,3.75rem)]"
            >
              Landscaping in Portland
            </h1>
            <p className="max-w-[34ch] font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
              Custom patios, native plantings, retaining walls, and irrigation
              across the Portland metro.
            </p>
            <div className="min-w-0">
              <button
                type="button"
                data-open-quote="Landscaping in Portland"
                data-quote-mode="quote"
                data-track-label="hero_request_quote"
                aria-haspopup="dialog"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 font-body text-[15px] font-medium text-white transition-[background-color,transform] duration-200 hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none md:w-auto"
              >
                Request a Free Quote
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Caption row */}
      <div className="flex justify-end px-6 pt-3 md:px-8">
        <p className="font-body text-[clamp(0.8125rem,0.9vw,0.875rem)] leading-[1.45] tracking-[0.01em] text-[#1e2a24]">
          Concrete pavers, salal, ferns
        </p>
      </div>
    </section>
  );
}

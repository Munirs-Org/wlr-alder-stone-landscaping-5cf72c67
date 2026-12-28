import React from "react";

export default function BlogHero() {
  return (
    <section
      id="hero-blog"
      data-analytics-section="hero"
      aria-labelledby="blog-hero-heading"
      className="relative w-full bg-[#f7f5ef] py-0"
    >
      <div className="relative w-full">
        {/* Photo: full-bleed before/after pair */}
        <div className="relative z-0 w-full bg-[#eae7de]">
          <img
            src="/assets/images/01-brand-photo.webp"
            alt="Side-by-side pair of photographs of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence"
            loading="eager"
            decoding="sync"
            className="block h-[300px] w-full border-b border-[#d8d4c8] object-cover object-[50%_45%] sm:h-[clamp(520px,56vw,760px)]"
          />
        </div>

        {/* Before / After chips */}
        <span
          className="absolute left-3 top-3 z-[2] rounded-[6px] border border-[#d8d4c8] bg-[#f7f5ef] px-3 py-2 font-sans text-[12px] font-medium uppercase leading-none tracking-[0.08em] text-[#1e2a24] sm:left-5 sm:top-5"
        >
          Before
        </span>
        <span
          className="absolute left-[calc(50%+12px)] top-3 z-[2] rounded-[6px] border border-[#d8d4c8] bg-[#f7f5ef] px-3 py-2 font-sans text-[12px] font-medium uppercase leading-none tracking-[0.08em] text-[#1e2a24] sm:left-[calc(50%+20px)] sm:top-5"
        >
          After
        </span>

        {/* Caption chip, bottom right (hidden below 640px) */}
        <span className="absolute bottom-5 right-8 z-[2] hidden rounded-[6px] bg-[rgba(30,42,36,0.78)] px-[10px] py-[6px] font-sans text-[13px] leading-[1.45] text-[#14161a] sm:inline-block">
          Concrete pavers, salal, ferns.
        </span>

        {/* White card: static on phones, overlapping lower-left on larger screens */}
        <div className="relative z-[3] mx-4 -mt-10 rounded-none border border-[#d8d4c8] bg-white px-5 py-6 sm:absolute sm:bottom-0 sm:left-0 sm:mx-0 sm:mt-0 sm:w-[min(520px,100%)] sm:border-0 sm:border-r sm:border-t sm:border-[#d8d4c8] sm:px-10 sm:pb-9 sm:pt-10">
          <p className="m-0 mb-3 font-sans text-[13px] font-medium uppercase leading-[1.45] tracking-[0.1em] text-[#4a6348]">
            Portland, OR
          </p>
          <h1
            id="blog-hero-heading"
            className="m-0 mb-4 font-display text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.025em] text-[#1e2a24] text-balance sm:text-[clamp(2.25rem,4.5vw,3.75rem)]"
          >
            Landscaping Blog
          </h1>
          <p className="m-0 mb-6 max-w-[34ch] font-sans text-[1rem] leading-[1.6] text-[#575b52] sm:text-[clamp(1rem,1.1vw,1.0625rem)]">
            Project notes from yards around the metro.
          </p>
          <button
            type="button"
            data-open-quote="Landscaping Blog"
            data-quote-mode="quote"
            data-track-label="hero_request_quote"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 font-sans text-[15px] font-medium leading-none text-white transition-colors duration-200 hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none"
          >
            Request a Free Quote
          </button>
        </div>
      </div>
    </section>
  );
}

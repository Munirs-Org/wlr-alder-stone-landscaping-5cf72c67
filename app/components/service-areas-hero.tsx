export default function ServiceAreasHero() {
  return (
    <section
      data-analytics-section="hero"
      className="relative overflow-hidden bg-[#f7f5ef] md:min-h-[clamp(560px,62vw,680px)]"
    >
      <div className="relative h-[360px] w-full md:absolute md:inset-0 md:z-0 md:h-full">
        <img
          src="/assets/images/01-brand-photo.webp"
          alt="Side-by-side pair of photographs of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence; right, a finished paver patio with stone retaining walls and native plantings."
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-[center_45%]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 z-[2] w-[2px] -translate-x-1/2 bg-[#f7f5ef]"
        />
      </div>

      <div className="relative z-10 mx-6 -mt-14 w-auto border border-[#d8d4c8] bg-white px-6 py-6 md:absolute md:bottom-8 md:left-8 md:mx-0 md:mt-0 md:w-[min(460px,calc(100%_-_64px))] md:px-7 md:pb-6 md:pt-7">
        <p
          className="mb-3 text-[clamp(0.8125rem,0.9vw,0.875rem)] font-medium uppercase leading-[1.45] tracking-[0.08em] text-[#5f7a5c]"
          style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
        >
          Portland metro
        </p>

        <h1
          className="m-0 mb-4 text-balance text-[clamp(2.25rem,9vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-[#1e2a24] [hyphens:none] [overflow-wrap:normal] md:text-[clamp(2rem,3.4vw,3rem)]"
          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
        >
          Landscaping Service Areas
        </h1>

        <p
          className="m-0 mb-6 max-w-none text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24] md:max-w-[30ch]"
          style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
        >
          Alder &amp; Stone Landscaping serves homeowners and small commercial property managers
          across the Portland metro.
        </p>

        <button
          type="button"
          data-open-quote="Landscaping Service Areas"
          data-quote-mode="quote"
          data-track-label="hero_request_quote"
          className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[6px] border-0 bg-[#5f7a5c] px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] active:translate-y-px motion-reduce:transition-none md:w-auto"
          style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
        >
          Request a Free Quote
        </button>
      </div>
    </section>
  );
}

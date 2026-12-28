export default function WlrTemplatesServicesHero() {
  return (
    <section
      id="hero-patio-pavers"
      data-analytics-section="hero"
      className="relative w-full bg-[#f7f5ef] py-0"
    >
      <div className="hero-media relative w-full overflow-hidden">
        <div className="relative w-full overflow-hidden border-y border-[#d8d4c8] bg-[#eae7de] aspect-[4/3] md:aspect-[2.1/1]">
          <img
            src="/assets/images/01-brand-photo.webp"
            alt="Side-by-side pair of photographs of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence; right, wet concrete pavers, a low stone retaining wall and ferns along a cedar fence"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-[center_45%] md:object-[center_42%]"
          />
        </div>

        <p className="absolute bottom-3 right-3 z-[2] border border-[#d8d4c8] bg-white px-[10px] py-[6px] font-body text-[12px] font-medium leading-[1.3] text-[#1e2a24] md:bottom-5 md:right-6 md:text-[13px]">
          Concrete pavers, salal, ferns
        </p>

        <div className="relative z-[3] w-full border-b border-[#d8d4c8] bg-white px-6 pb-7 pt-6 md:absolute md:bottom-8 md:left-[max(32px,calc((100vw-1200px)/2+32px))] md:w-[min(420px,calc(100%-48px))] md:border md:px-8 md:pb-7 md:pt-8">
          <p className="mb-3 font-body text-[13px] font-medium uppercase leading-[1.3] tracking-[0.08em] text-[#5f7a5c]">
            Portland, OR
          </p>
          <h1 className="m-0 mb-[14px] font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-[#1e2a24] text-balance">
            Patio And Paver Installation
          </h1>
          <p className="m-0 mb-[22px] max-w-[34ch] font-body text-[16px] leading-[1.6] text-[#1e2a24] md:text-[clamp(1rem,1.1vw,1.0625rem)]">
            Custom patio and paver installation, designed and built by one crew across the Portland metro.
          </p>
          <button
            type="button"
            data-open-quote="Patio And Paver Installation"
            data-quote-mode="quote"
            data-track-label="hero_request_quote"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 font-body text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] active:translate-y-px md:min-h-[44px] md:w-auto"
          >
            Request a Free Quote
          </button>
        </div>
      </div>
    </section>
  );
}

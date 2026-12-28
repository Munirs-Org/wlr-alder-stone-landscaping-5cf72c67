export default function FaqHero() {
  return (
    <section
      id="faq-hero"
      data-analytics-section="hero"
      className="bg-[#f7f5ef] pb-[clamp(48px,6vw,72px)] pt-0"
    >
      <div className="w-full border-b border-[#d8d4c8]">
        <img
          src="/assets/images/01-brand-photo.webp"
          alt="Side-by-side pair of photographs of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence; right, the same yard finished with a wet stone paver patio, a low retaining wall and ferns and shrubs along the fence."
          width={2309}
          height={1732}
          loading="eager"
          decoding="sync"
          className="block h-[clamp(300px,48vw,640px)] w-full object-cover object-center"
        />
      </div>

      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="relative z-10 mt-[calc(-1*clamp(96px,18vw,240px))] w-[calc(100%-48px)] max-w-none border border-[#d8d4c8] bg-[#ffffff] p-6 md:w-full md:max-w-[760px] md:p-10">
          <p className="font-sans text-[13px] font-medium uppercase tracking-[0.14em] text-[#5f7a5c]">
            Portland, OR
          </p>

          <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-[#1e2a24] [text-wrap:balance]">
            Landscaping FAQ: Landscaping Questions, Answered
          </h1>

          <p className="mt-4 max-w-[52ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] font-normal leading-[1.6] text-[#1e2a24]/80">
            Plain answers about site visits, patios, retaining walls, slopes, and
            ongoing care across the Portland metro.
          </p>

          <button
            type="button"
            data-open-quote="Landscaping FAQ"
            data-quote-mode="quote"
            data-track-label="hero_request_quote"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 font-sans text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] motion-reduce:transition-none"
          >
            Request a Free Quote
          </button>
        </div>
      </div>
    </section>
  );
}

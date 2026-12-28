export default function ProcessHero() {
  return (
    <section
      id="hero"
      data-analytics-section="hero"
      aria-labelledby="process-hero-heading"
      className="relative min-h-[85svh] bg-[#f7f5ef] pb-[clamp(72px,8vw,112px)] pt-0"
    >
      <div className="relative w-full overflow-hidden border-y border-[#d8d4c8] bg-[#eae7de] aspect-[4/3] md:aspect-[21/9]">
        <img
          src="/assets/images/01-brand-photo.webp"
          alt="Side-by-side pair of photographs of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence; right, wet stone pavers, a low retaining wall, and ferns."
          loading="eager"
          decoding="sync"
          className="block h-full w-full object-cover object-[center_60%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 z-[1] w-[2px] -translate-x-1/2 bg-[#f7f5ef]"
        />
      </div>

      <div className="relative z-[2] mx-auto -mt-8 w-full max-w-[1200px] px-6 md:-mt-16 md:px-8">
        <div className="w-full max-w-none border border-[#d8d4c8] bg-white p-6 md:max-w-[560px] md:px-9 md:pb-9 md:pt-8">
          <p className="font-sans text-[12px] font-medium uppercase leading-[1.45] tracking-[0.12em] text-[#5f7a5c]">
            Portland, OR
          </p>
          <h1
            id="process-hero-heading"
            className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-[#1e2a24] [text-wrap:balance]"
          >{"Landscape Design Build Process: From First Visit to Finished Yard"}</h1>
          <p className="mt-4 max-w-none font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24] md:max-w-[44ch]">
            One crew walks the property, draws the layout, builds it, and maintains it for years.
          </p>
          <button
            type="button"
            data-open-quote="Landscape Design Build Process"
            data-quote-mode="quote"
            data-track-label="hero_request_quote"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[6px] border-0 bg-[#5f7a5c] px-5 py-3 font-sans text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] active:translate-y-px motion-reduce:transition-none"
          >
            Request a Free Quote
          </button>
        </div>
      </div>
    </section>
  );
}

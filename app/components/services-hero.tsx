export default function ServicesHero() {
  return (
    <section
      id="hero-services"
      data-analytics-section="hero"
      aria-labelledby="services-hero-heading"
      className="bg-[#f7f5ef] py-0"
    >
      <figure className="relative m-0 w-full md:h-[clamp(520px,72vh,720px)] md:overflow-hidden">
        <div className="relative aspect-[4/3] min-h-[320px] w-full overflow-hidden md:aspect-auto md:h-full md:min-h-0">
          <img
            src="/assets/images/01-brand-photo.webp"
            alt="Before and after pair of the same Portland backyard: bare compacted soil and an old cracked concrete path on the left, a new paver patio with a block retaining wall and ferns on the right"
            loading="eager"
            decoding="sync"
            className="h-full w-full border-0 object-cover object-[center_60%]"
          />

          <span
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 top-0 z-[2] w-[2px] -translate-x-1/2 bg-[#f7f5ef]"
          />

          <span className="absolute left-4 top-4 z-[3] inline-flex items-center border border-[#d8d4c8] bg-white px-[10px] py-[6px] font-sans text-[13px] font-medium leading-[1.2] text-[#1e2a24] md:left-6 md:top-6">
            Before
          </span>
          <span className="absolute left-[calc(50%+16px)] top-4 z-[3] inline-flex items-center border border-[#d8d4c8] bg-white px-[10px] py-[6px] font-sans text-[13px] font-medium leading-[1.2] text-[#1e2a24] md:left-[calc(50%+24px)] md:top-6">
            After
          </span>
        </div>

        <figcaption className="relative z-10 mx-6 -mt-12 w-auto border border-[#d8d4c8] bg-white p-6 md:absolute md:bottom-12 md:left-8 md:mx-0 md:mt-0 md:w-[560px] md:max-w-[calc(100%-64px)] md:p-10">
          <p className="mb-4 font-sans text-[13px] font-medium uppercase leading-[1.2] tracking-[0.12em] text-[#5f7a5c]">
            Services
          </p>
          <h1
            id="services-hero-heading"
            className="mb-4 font-display text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.025em] text-[#1e2a24] text-balance md:text-[clamp(2.25rem,4.5vw,3.75rem)]"
          >
            Outdoor Design And Landscaping Services
          </h1>
          <p className="mb-6 max-w-[44ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
            Custom patios, native plantings, retaining walls, and irrigation for the Portland metro.
          </p>
          <button
            type="button"
            data-open-quote="Outdoor Design And Landscaping Services"
            data-quote-mode="quote"
            data-track-label="hero_request_quote"
            aria-haspopup="dialog"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 font-sans text-[15px] font-medium text-white transition-colors hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] md:w-auto"
          >
            Request a Free Quote
          </button>
        </figcaption>
      </figure>
    </section>
  );
}

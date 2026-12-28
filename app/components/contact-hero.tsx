export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      data-analytics-section="hero"
      aria-labelledby="contact-title"
      className="relative w-full bg-[#f7f5ef] py-0 md:min-h-[70svh]"
    >
      <div className="relative">
        {/* Full-bleed before/after photo band */}
        <div className="relative h-[320px] w-full overflow-hidden bg-[#eae7de] md:h-[clamp(440px,46vw,660px)]">
          <img
            src="/assets/images/01-brand-photo.webp"
            alt="Side-by-side pair of photographs of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence; right, a jointed paver patio with a low stone edge and shrubs and ferns along the fence"
            width={2309}
            height={1732}
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover"
            style={{ objectPosition: "50% 58%" }}
          />

          <span className="absolute left-4 top-4 z-10 inline-flex items-center border border-[#d8d4c8] bg-[#f7f5ef] px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#1e2a24] md:left-8 md:top-8">
            Before
          </span>
          <span className="absolute left-[calc(50%+16px)] top-4 z-10 inline-flex items-center border border-[#d8d4c8] bg-[#f7f5ef] px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#1e2a24] md:left-[calc(50%+32px)] md:top-8">
            After
          </span>
        </div>

        {/* White card overlapping the lower left of the pair */}
        <div className="relative z-20 mx-6 -mt-14 md:pointer-events-none md:absolute md:inset-x-0 md:bottom-0 md:mx-auto md:mt-0 md:max-w-[1200px] md:px-8">
          <div className="pointer-events-auto w-full max-w-[600px] border border-[#d8d4c8] bg-white p-6 md:p-10">
            <p className="mb-4 font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-[#4f6a4d]">
              Contact
            </p>
            <h1
              id="contact-title"
              className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-[#1e2a24] [text-wrap:balance]"
            >
              Contact Alder &amp; Stone Landscaping
            </h1>
            <p className="mt-4 max-w-[46ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
              Custom patios, native plantings, retaining walls, and irrigation for the Portland metro.
            </p>
            <button
              type="button"
              data-open-quote="Landscape Quote"
              data-quote-mode="quote"
              data-track-label="hero_request_quote"
              className="mt-6 inline-flex min-h-[44px] items-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] active:translate-y-px motion-reduce:transition-none"
            >
              Request a Free Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

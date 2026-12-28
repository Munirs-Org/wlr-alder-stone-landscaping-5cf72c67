export default function FaqCta() {
  return (
    <section
      id="faq-cta"
      aria-labelledby="faq-cta-heading"
      className="w-full bg-[#eae7de] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center md:gap-x-12 md:gap-y-10">
          <div className="md:col-span-6">
            <h2
              id="faq-cta-heading"
              className="max-w-[16ch] font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]"
            >
              Request a Free Landscape Quote
            </h2>
            <p className="mt-4 max-w-[46ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]/80">
              Tell us the address, a rough idea of what you want to change, and
              whether you are thinking patio, planting, walls, irrigation, or
              ongoing care.
            </p>
            <button
              type="button"
              data-open-quote="Landscape Quote"
              data-quote-mode="quote"
              data-track-label="faq_cta_request_quote"
              className="mt-8 inline-flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 font-sans text-[15px] font-medium whitespace-nowrap text-white transition-colors duration-200 hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] motion-reduce:transition-none md:w-auto"
            >
              Request a Free Quote
            </button>
          </div>

          <div className="md:col-span-6">
            <div className="grid grid-cols-2 gap-[2px] bg-[#f7f5ef]">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Before: a thin, patchy front lawn with bare soil showing beside a worn concrete walk"
                loading="eager"
                decoding="sync"
                className="block aspect-[4/3] w-full border border-[#d8d4c8] object-cover object-[20%_50%]"
              />
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="After: the same yard rebuilt with a clean paver path and a full, even lawn"
                loading="eager"
                decoding="sync"
                className="block aspect-[4/3] w-full border border-[#d8d4c8] object-cover object-[80%_50%]"
              />
            </div>
            <div className="mt-[12px] grid grid-cols-2 gap-[2px]">
              <span className="font-sans text-[13px] font-medium uppercase tracking-[0.08em] text-[#1e2a24]/70">
                Before
              </span>
              <span className="font-sans text-[13px] font-medium uppercase tracking-[0.08em] text-[#1e2a24]/70">
                After
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

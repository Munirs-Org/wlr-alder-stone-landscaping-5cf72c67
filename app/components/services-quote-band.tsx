"use client";

export default function ServicesQuoteBand() {
  const openQuoteModal = () => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "quote", source: "services-quote-band" },
      })
    );
  };

  return (
    <section
      id="quote-band"
      data-analytics-section="quote-band"
      aria-labelledby="services-quote-band-heading"
      className="bg-[#f7f5ef] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="mb-3 font-sans text-[clamp(0.8125rem,0.9vw,0.875rem)] font-medium uppercase tracking-[0.12em] text-[#5f7a5c]">
              NEXT STEP
            </p>
            <h2
              id="services-quote-band-heading"
              className="mb-3 font-display text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] text-balance md:text-[clamp(1.75rem,3vw,2.5rem)]"
            >
              Request a <span className="text-[#5f7a5c]">Free Landscape Quote</span>
            </h2>
            <p className="mb-6 font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
              Tell us the address and what you want to change.
            </p>

            <button
              type="button"
              onClick={openQuoteModal}
              data-open-quote="quote"
              data-track-label="quote_band_request_quote"
              aria-haspopup="dialog"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 font-sans text-[15px] font-medium text-white transition-colors hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] md:w-auto"
            >
              Request a Free Quote
            </button>

            <div className="mt-6 flex flex-col items-start gap-2">
              <a
                href="tel:+15035550167"
                data-track-label="phone_call"
                className="font-sans text-[16px] text-[#1e2a24] underline decoration-[#5f7a5c] underline-offset-[3px] transition-colors hover:text-[#5f7a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c]"
              >
                (503) 555-0167
              </a>
              <a
                href="mailto:hello@alderandstonelandscaping.com"
                className="break-words font-sans text-[16px] text-[#1e2a24] underline decoration-[#5f7a5c] underline-offset-[3px] transition-colors hover:text-[#5f7a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c]"
              >
                hello@alderandstonelandscaping.com
              </a>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#d8d4c8]">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Before and after pair of the same Portland backyard: bare soil and a cracked concrete path on the left, a new paver patio with a block wall and ferns on the right"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-[center_60%]"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 top-0 z-[2] w-[2px] -translate-x-1/2 bg-[#f7f5ef]"
              />
              <span className="absolute left-3 top-3 z-[3] border border-[#d8d4c8] bg-white px-2.5 py-1.5 font-sans text-[13px] font-medium text-[#1e2a24] md:left-4 md:top-4">
                Before
              </span>
              <span className="absolute left-[calc(50%+12px)] top-3 z-[3] border border-[#d8d4c8] bg-white px-2.5 py-1.5 font-sans text-[13px] font-medium text-[#1e2a24] md:left-[calc(50%+16px)] md:top-4">
                After
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

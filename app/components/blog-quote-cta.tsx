"use client";

import Link from "next/link";

export default function BlogQuoteCta() {
  const openQuoteModal = () => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "quote", source: "blog_quote_cta" },
      })
    );
  };

  return (
    <section
      id="quote-band"
      data-analytics-section="blog-quote-cta"
      className="w-full bg-[#f7f5ef] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <p className="mb-4 font-sans text-[13px] font-medium uppercase leading-[1.45] tracking-[0.1em] text-[#4a6348]">
          Next Step
        </p>

        <div className="grid grid-cols-1 items-center gap-7 border border-[#d8d4c8] bg-white px-5 py-6 md:gap-10 md:p-10 lg:grid-cols-2">
          <div className="min-w-0">
            <h2 className="mb-4 font-display text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] text-balance md:text-[clamp(1.75rem,3vw,2.5rem)]">
              Request a Free Landscape Quote
            </h2>

            <p className="mb-3 max-w-[46ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] font-normal leading-[1.6] text-[#1e2a24]">
              Tell us the address, a rough idea of what you want to change, and
              whether you are thinking patio, planting, walls, irrigation, or
              ongoing care.
            </p>
            <p className="mb-3 max-w-[46ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] font-normal leading-[1.6] text-[#1e2a24]">
              We will set up a time to walk the property and follow up with a
              written scope and price.
            </p>

            <button
              type="button"
              onClick={openQuoteModal}
              data-open-quote="quote"
              data-track-label="blog_quote_cta_request_quote"
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 font-sans text-[15px] font-medium leading-none text-white transition-colors duration-200 hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none"
            >
              Request a Free Quote
            </button>

            <div className="mt-5 flex flex-col gap-2">
              <a
                href="tel:+15035550167"
                data-track-label="phone_call"
                className="inline-flex min-h-[44px] items-center font-sans text-[15px] font-normal leading-[1.5] text-[#1e2a24] underline decoration-[#5f7a5c] underline-offset-[3px] transition-colors duration-200 hover:text-[#5f7a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] motion-reduce:transition-none"
              >
                (503) 555-0167
              </a>
              <a
                href="mailto:hello@alderandstonelandscaping.com"
                className="inline-flex min-h-[44px] items-center font-sans text-[15px] font-normal leading-[1.5] text-[#1e2a24] underline decoration-[#5f7a5c] underline-offset-[3px] transition-colors duration-200 hover:text-[#5f7a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] [overflow-wrap:anywhere] motion-reduce:transition-none"
              >
                hello@alderandstonelandscaping.com
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center font-sans text-[15px] font-normal leading-[1.5] text-[#1e2a24] underline decoration-[#5f7a5c] underline-offset-[3px] transition-colors duration-200 hover:text-[#5f7a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] motion-reduce:transition-none"
              >
                Send the full details instead
              </Link>
            </div>
          </div>

          <figure className="m-0 min-w-0">
            <img
              src="/assets/images/01-brand-photo.webp"
              alt="Before and after of a terraced Beaverton backyard: bare slope and old timber steps replaced by a stone retaining wall, concrete paver landing and stone steps."
              loading="eager"
              decoding="sync"
              className="block aspect-[4/3] w-full border border-[#d8d4c8] object-cover object-center"
            />
            <figcaption>
              <div className="grid grid-cols-2 gap-0 pt-3">
                <span className="font-sans text-[13px] font-medium uppercase leading-[1.45] tracking-[0.08em] text-[#575b52]">
                  Before
                </span>
                <span className="font-sans text-[13px] font-medium uppercase leading-[1.45] tracking-[0.08em] text-[#575b52]">
                  After
                </span>
              </div>
              <p className="mt-2 font-sans text-[15px] font-normal leading-[1.6] text-[#575b52]">
                Terraced backyard, Beaverton.
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Phone } from "lucide-react";

const KEY_POINT = "Before and after: concrete pavers, salal, ferns.";

export default function WlrTemplatesServiceAreasCta() {
  const openQuote = () => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "quote", source: "service-areas-cta" },
      }),
    );
  };

  return (
    <section
      id="quote-cta"
      data-analytics-section="quote-cta"
      aria-labelledby="wlr-templates-service-areas-cta-heading"
      className="w-full bg-[#f7f5ef] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-6 border border-[#d8d4c8] bg-white p-6 md:gap-8 md:p-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="min-w-0">
            <p className="font-body text-[12px] font-medium uppercase tracking-[0.12em] text-[#5f7a5c]">
              Next Step
            </p>
            <h2
              id="wlr-templates-service-areas-cta-heading"
              className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]"
            >
              Request a Free Landscape Quote
            </h2>
            <p className="mt-4 max-w-[46ch] font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
              Tell us the address, a rough idea of what you want to change, and
              whether you are thinking patio, planting, walls, irrigation, or
              ongoing care.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={openQuote}
                data-open-quote="quote"
                data-track-label="service_areas_cta_request_quote"
                aria-haspopup="dialog"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 font-body text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none sm:w-auto"
              >
                Request a Free Quote
              </button>
              <a
                href="tel:5035550167"
                data-track-label="phone_call"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 font-body text-[15px] font-medium text-[#1e2a24] underline decoration-[#5f7a5c] decoration-1 underline-offset-[3px] transition-colors duration-200 hover:text-[#5f7a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] motion-reduce:transition-none"
              >
                <Phone aria-hidden="true" className="h-4 w-4 shrink-0" />
                (503) 555-0167
              </a>
            </div>
          </div>

          <figure className="min-w-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#d8d4c8] bg-[#eae7de]">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Side-by-side pair of photographs of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence"
                width={1200}
                height={900}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-[center_50%]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[#f7f5ef]"
              />
            </div>
            <figcaption className="mt-2 font-body text-[13px] leading-[1.45] text-[#1e2a24] md:text-[14px]">
              {KEY_POINT}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

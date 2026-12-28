"use client";

import {
  GeneratedImage_a53_contact__contact_1,
  GeneratedImage_a53_contact_closing_cta_2,
} from "../../components/generated-assets";

export default function ContactClosingCta() {
  function handleOpenQuote() {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "quote", service: "Landscape Quote" },
      }),
    );
  }

  return (
    <section
      id="closing-quote"
      data-analytics-section="contact-closing-cta"
      className="w-full bg-[#eae7de] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <p className="mb-4 font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-[#4f6a4d]">
              Next step
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]">
              Tell us what the yard needs.
            </h2>
            <p className="mt-4 max-w-[48ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
              Send the address and a rough idea of what you want to change. We
              will reply to set a time to walk it with you.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                type="button"
                onClick={handleOpenQuote}
                data-open-quote="Landscape Quote"
                data-track-label="closing_request_quote"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-[#5f7a5c] px-5 py-3 font-sans text-[15px] font-medium text-white transition-colors hover:bg-[#1e2a24] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] sm:w-auto"
              >
                Request a Free Quote
              </button>
              <a
                href="mailto:hello@alderandstonelandscaping.com"
                data-track-label="closing_email"
                className="break-all font-sans text-[15px] text-[#1e2a24] underline decoration-[#5f7a5c] underline-offset-[3px] transition-colors hover:text-[#4f6a4d] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c]"
              >
                hello@alderandstonelandscaping.com
              </a>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="grid aspect-[3/2] w-full grid-cols-2 gap-[2px] border border-[#d8d4c8] bg-[#f7f5ef]">
              <div className="relative overflow-hidden">
                <GeneratedImage_a53_contact__contact_1 className="absolute inset-0 h-full w-full object-cover" />
                <img
                  src="/assets/images/01-brand-photo.webp"
                  alt="Macro of wet grey stone pavers with dark joints after rain"
                  loading="eager"
                  decoding="sync"
                  className="relative h-full w-full object-cover"
                  style={{ objectPosition: "50% 50%" }}
                />
              </div>
              <div className="overflow-hidden">
                <GeneratedImage_a53_contact_closing_cta_2 className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

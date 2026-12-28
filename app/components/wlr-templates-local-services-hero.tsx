import React from "react";

export default function WlrTemplatesLocalServicesHero() {
  return (
    <section
      id="hero-local-service"
      data-analytics-section="hero"
      aria-labelledby="hero-local-service-heading"
      className="relative w-full bg-background pt-0 pb-12 md:pb-24"
    >
      <div className="w-full">
        <img
          src="/assets/images/01-brand-photo.webp"
          alt="Before and after pair of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence; right, a stone paver patio with a low retaining wall and ferns."
          loading="eager"
          decoding="sync"
          className="block h-auto w-full aspect-[4/3] md:aspect-[21/9] object-cover object-[center_55%] border-b border-border"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="relative mt-6 md:mt-0">
          <div className="w-full border border-border bg-surface p-6 md:absolute md:left-8 md:bottom-[-48px] md:z-10 md:max-w-[560px] md:p-8">
            <p className="font-body text-[clamp(0.8125rem,0.9vw,0.875rem)] leading-[1.45] tracking-[0.01em] uppercase text-primary">
              PORTLAND, OR
            </p>

            <h1
              id="hero-local-service-heading"
              className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] tracking-[-0.025em] text-foreground [text-wrap:balance]"
            >
              Patio And Paver Installation in{" "}
              <span className="text-primary">Portland</span>
            </h1>

            <p className="mt-4 max-w-[46ch] font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-foreground">
              Custom patios and retaining walls, built and planted for wet
              winters and dry summers.
            </p>

            <button
              type="button"
              data-open-quote="Patio And Paver Installation"
              data-quote-mode="quote"
              data-track-label="hero_request_quote"
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-primary px-5 py-3 font-body text-[15px] font-medium text-primary-foreground transition-colors duration-200 hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary md:w-auto"
            >
              Request a Free Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

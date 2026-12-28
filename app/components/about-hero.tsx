export default function AboutHero() {
  return (
    <section
      id="hero"
      data-analytics-section="hero"
      aria-labelledby="about-hero-heading"
      className="relative w-full overflow-hidden bg-background py-0 pb-12 md:min-h-[clamp(600px,82svh,780px)] md:pb-0"
    >
      <div className="relative h-[56svh] min-h-[360px] max-h-[460px] w-full md:absolute md:inset-0 md:h-full md:max-h-none md:min-h-0">
        <img
          src="/assets/images/01-brand-photo.webp"
          alt="Before and after of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence; right, a paver patio with a low retaining wall and ferns"
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-[center_45%]"
        />
        <span
          className="absolute left-4 top-4 z-[1] rounded-[3px] bg-[rgba(30,42,36,0.78)] px-[10px] py-[6px] font-body text-[11px] font-medium uppercase leading-none tracking-[0.08em] text-[#14161a] md:left-8 md:top-6 md:text-[12px]"
        >
          Before
        </span>
        <span
          className="absolute left-[calc(50%+12px)] top-4 z-[1] rounded-[3px] bg-[rgba(30,42,36,0.78)] px-[10px] py-[6px] font-body text-[11px] font-medium uppercase leading-none tracking-[0.08em] text-[#14161a] md:left-[calc(50%+24px)] md:top-6 md:text-[12px]"
        >
          After
        </span>
      </div>

      <div className="relative z-[2] mx-6 -mt-[72px] w-auto border border-border bg-surface px-6 py-7 md:absolute md:bottom-12 md:left-[max(32px,calc((100vw-1200px)/2+32px))] md:mx-0 md:mt-0 md:w-[min(560px,calc(100%-64px))] md:px-10 md:pb-9 md:pt-10">
        <p className="mb-3 font-body text-[12px] font-medium uppercase leading-[1.2] tracking-[0.12em] text-primary">
          Portland metro landscaping
        </p>
        <h1
          id="about-hero-heading"
          className="font-display text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] text-foreground text-balance md:text-[clamp(2.25rem,4.5vw,3.75rem)]"
        >
          About Alder &amp; Stone Landscaping
        </h1>
        <hr className="my-4 mt-5 border-0 border-t border-border" />
        <p className="max-w-[44ch] font-body text-[16px] leading-[1.6] text-foreground md:text-[clamp(1rem,1.1vw,1.0625rem)]">
          Custom patios, native plantings, retaining walls, and irrigation for the Portland metro.
        </p>
        <button
          type="button"
          data-open-quote="Landscape Quote"
          data-quote-mode="quote"
          data-track-label="hero_request_quote"
          aria-haspopup="dialog"
          className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-button,var(--radius-md,0.5rem))] bg-primary px-5 py-3 font-body text-[15px] font-medium text-primary-foreground transition-colors hover:bg-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none md:w-auto"
        >
          Request a Free Quote
        </button>
      </div>
    </section>
  );
}

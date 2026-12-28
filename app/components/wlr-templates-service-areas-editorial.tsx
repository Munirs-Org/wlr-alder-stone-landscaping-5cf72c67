const faqItems = [
  {
    question: "Do you charge for the quote?",
    answer: "No, the initial site visit and written proposal are free, with no obligation.",
  },
  {
    question: "Do you handle both design and installation?",
    answer: "Yes, we plan the layout and plant list, then build it with our own crew.",
  },
  {
    question: "Do you take on commercial properties?",
    answer:
      "Yes. Small commercial sites in the metro run on the same cleanup and maintenance schedules as residential yards.",
  },
];

export default function WlrTemplatesServiceAreasEditorial() {
  return (
    <section
      id="details-and-questions"
      data-region="wlr-templates-service-areas-editorial"
      className="w-full bg-[#eae7de] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <p className="font-body text-[12px] font-medium uppercase tracking-[0.12em] text-[#5f7a5c]">
          Details &amp; Questions
        </p>
        <h2 className="mt-3 max-w-[24ch] font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.02em] text-[#1e2a24] text-balance">
          Built Around the Way the Northwest Grows
        </h2>

        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <div className="relative min-w-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#d8d4c8]">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Side-by-side pair of photographs of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence"
                width={2309}
                height={1732}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-center"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[#f7f5ef]"
              />
            </div>
            <div className="mt-3 border border-[#d8d4c8] bg-white px-5 py-4 lg:absolute lg:bottom-0 lg:right-0 lg:z-[2] lg:mt-0 lg:max-w-[280px]">
              <p className="font-body text-[14px] leading-[1.45] text-[#1e2a24]">
                Drought-tolerant planting, drip irrigation / Portland, OR
              </p>
            </div>
          </div>

          <div className="grid min-w-0 gap-4 border border-[#d8d4c8] bg-white p-6 lg:p-8">
            <h3 className="font-display text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.25] tracking-[-0.01em] text-[#1e2a24] text-balance">
              We design for the climate you actually live in.
            </h3>
            <p className="font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
              Wet winters and dry summers punish the wrong plant list, so we build around natives and
              drought-tolerant species that handle both. Every layout is planned so mowing, watering, and
              pruning stay simple for years.
            </p>
          </div>
        </div>

        <div className="mt-12 lg:mt-[clamp(56px,7vw,96px)]">
          <p className="font-body text-[12px] font-medium uppercase tracking-[0.12em] text-[#5f7a5c]">
            Questions
          </p>
          <h3 className="mt-2 max-w-[26ch] font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.15] tracking-[-0.02em] text-[#1e2a24] text-balance">
            Questions We Hear Before the First Visit
          </h3>

          <div className="mt-6 grid grid-cols-2 gap-2 lg:grid-cols-[240px_240px]">
            <div className="aspect-square w-full overflow-hidden border border-[#d8d4c8] lg:aspect-[4/3]">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Wet concrete pavers and stone joints in the finished Portland yard"
                width={2309}
                height={1732}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
                style={{ objectPosition: "78% 72%" }}
              />
            </div>
            <div className="aspect-square w-full overflow-hidden border border-[#d8d4c8] lg:aspect-[4/3]">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Fern fronds and native planting beside the finished paver patio"
                width={2309}
                height={1732}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
                style={{ objectPosition: "82% 38%" }}
              />
            </div>
          </div>

          <div className="mt-6 border border-[#d8d4c8] bg-white px-4 py-0 lg:px-6 lg:py-2">
            {faqItems.map((item, index) => (
              <div
                key={item.question}
                className={`grid grid-cols-1 gap-2 py-4 lg:grid-cols-[1fr_1.2fr] lg:gap-6 lg:py-5 ${
                  index === faqItems.length - 1 ? "" : "border-b border-[#d8d4c8]"
                }`}
              >
                <p className="min-w-0 font-body text-[17px] font-medium leading-[1.4] text-[#1e2a24]">
                  {item.question}
                </p>
                <p className="min-w-0 font-body text-[16px] leading-[1.6] text-[#1e2a24]">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

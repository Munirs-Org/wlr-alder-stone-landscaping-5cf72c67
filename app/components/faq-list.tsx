import React from "react";

type FaqRow = {
  title: string;
  text: string;
};

const FAQ_ROWS: FaqRow[] = [
  {
    title: "Do you charge for the quote?",
    text: "No. The initial site visit and written proposal are free, with no obligation. We walk the yard, talk through what you want to change, and put the scope in writing.",
  },
  {
    title: "How long does a patio or retaining wall take?",
    text: "Most patios run several days to a week depending on size, base prep, and drainage. Walls depend on length and height. Your written proposal includes a timeline for each stage.",
  },
  {
    title: "Can you work with a slope?",
    text: "Yes. Terraced retaining walls and graded beds are one of the most common reasons people call us. We plan how water moves across the yard before any block is set.",
  },
  {
    title: "Do you handle both design and installation?",
    text: "Yes. We plan the layout and the plant list, then build it with our own crew, so the drawing and the finished yard come from the same hands.",
  },
  {
    title: "Do you take on commercial properties?",
    text: "Yes. Small commercial sites across the metro run on the same cleanup and maintenance schedules as residential yards.",
  },
  {
    title: "Which areas do you serve?",
    text: "Portland, Beaverton, Lake Oswego, Tigard, and Vancouver, WA. If your address sits just outside those cities, send it over and we will tell you whether we can reach you.",
  },
  {
    title: "What does native planting actually do?",
    text: "Native and drought-tolerant plants are chosen for the light, soil, and water your yard already has. Once established, they need less watering and less replacing than a lawn or a bed of annuals.",
  },
  {
    title: "How does irrigation get planned?",
    text: "We lay out irrigation so beds and turf get water where they need it, not on the fence and the sidewalk. The layout follows the planting plan and the slope of the yard.",
  },
  {
    title: "Do you offer ongoing lawn maintenance?",
    text: "Yes. Seasonal yard cleanups and ongoing lawn maintenance keep a finished yard finished, so the work you paid for does not disappear under the next flush of weeds.",
  },
];

export default function FaqList() {
  return (
    <section
      id="faq-list"
      aria-labelledby="faq-list-heading"
      className="w-full bg-[#f7f5ef] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="max-w-[720px]">
          <p className="font-sans text-[13px] font-medium uppercase tracking-[0.14em] text-[#5f7a5c]">
            Explore Landscaping FAQ
          </p>
          <h2
            id="faq-list-heading"
            className="mt-3 font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance] md:text-[clamp(1.75rem,3vw,2.5rem)]"
          >
            Answers, in <span className="text-[#5f7a5c]">plain language</span>
          </h2>
        </div>

        <ol className="mt-8 list-none p-0 md:mt-12">
          {FAQ_ROWS.map((row, index) => (
            <li
              key={row.title}
              className="grid grid-cols-1 gap-2 border-t border-[#d8d4c8] py-6 last:border-b md:grid-cols-12 md:gap-x-8 md:gap-y-2 md:py-7"
            >
              <span
                aria-hidden="true"
                className="font-sans text-[13px] font-medium leading-[1.45] tracking-[0.08em] text-[#5f7a5c] [font-variant-numeric:tabular-nums] md:col-span-1 md:pt-1"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-[18px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#1e2a24] [text-wrap:balance] md:col-span-4 md:text-[clamp(1.125rem,1.5vw,1.375rem)]">
                {row.title}
              </h3>
              <p className="max-w-[62ch] font-sans text-[16px] leading-[1.6] text-[#1e2a24]/80 md:col-span-7 md:text-[clamp(1rem,1.1vw,1.0625rem)]">
                {row.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

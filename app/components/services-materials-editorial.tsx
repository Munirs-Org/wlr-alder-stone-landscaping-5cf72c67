const keyPoints = [
  "Concrete pavers, natural stone, and block retaining walls.",
  "Native and drought-tolerant plants, including salal and ferns.",
  "Irrigation setup and drainage planned with the layout.",
];

export default function ServicesMaterialsEditorial() {
  return (
    <section
      id="materials-editorial"
      data-analytics-section="materials-editorial"
      aria-labelledby="materials-editorial-heading"
      className="w-full bg-[#eae7de] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Wide 16:9 photograph of a block retaining wall cap with a spirit level */}
          <figure className="order-1 m-0 w-full md:order-none md:col-span-8 md:col-start-1 md:row-start-1">
            <img
              src="/assets/images/01-brand-photo.webp"
              alt="A spirit level resting on the cap of a block retaining wall with ferns and salal planted behind it"
              loading="eager"
              decoding="sync"
              className="block aspect-[16/9] w-full border border-[#d8d4c8] object-cover object-[center_55%]"
            />
          </figure>

          {/* White card overlapping the wide photograph */}
          <div className="relative z-10 order-2 -mt-12 w-full border border-[#d8d4c8] bg-white p-6 md:order-none md:col-span-7 md:col-start-6 md:row-start-2 md:-mt-[120px] md:p-10">
            <p className="mb-3 font-sans text-[clamp(0.8125rem,0.9vw,0.875rem)] font-medium uppercase tracking-[0.12em] text-[#5f7a5c]">
              MATERIALS &amp; PLANTING
            </p>
            <h2
              id="materials-editorial-heading"
              className="mb-4 font-display text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] text-balance md:text-[clamp(1.75rem,3vw,2.5rem)]"
            >
              How We Choose{" "}
              <span className="text-[#5f7a5c]">Materials and Plants</span> for
              a Portland Yard
            </h2>
            <p className="mb-6 font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
              Wet winters and dry summers punish the wrong plant list, so we
              build around natives and drought-tolerant species that handle
              both.
            </p>
            <ul className="m-0 list-none p-0">
              {keyPoints.map((point, index) => (
                <li
                  key={point}
                  className={`border-t border-[#d8d4c8] py-4 font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.5] text-[#1e2a24] ${
                    index === keyPoints.length - 1 ? "border-b" : ""
                  }`}
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* 4:3 macro detail of wet stone joints */}
          <figure className="order-3 m-0 w-full md:order-none md:col-span-4 md:col-start-1 md:row-start-2 md:mt-6">
            <img
              src="/assets/images/01-brand-photo.webp"
              alt="Close detail of wet stone joints and fern fronds in a Portland yard"
              loading="eager"
              decoding="sync"
              className="block aspect-[4/3] w-full border border-[#d8d4c8] object-cover object-[center_70%]"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

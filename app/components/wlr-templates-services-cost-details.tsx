export default function WlrTemplatesServicesCostDetails() {
  const keyPoints = [
    "Square footage, grading, and drainage are priced from the measured site.",
    "Materials move the number: concrete pavers versus natural stone.",
    "Planting cost depends on bed size and plant sizes at install.",
    "We put the scope and the price in writing before work starts.",
  ];

  return (
    <section
      id="cost-details"
      data-analytics-section="cost-details"
      className="w-full bg-[#ffffff] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <p className="mb-3 font-body text-[13px] font-medium uppercase tracking-[0.08em] text-[#5f7a5c]">
          Details
        </p>
        <h2 className="m-0 mb-10 max-w-[22ch] font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] text-balance md:text-[clamp(1.75rem,3vw,2.5rem)]">
          What Shapes the Cost of Your Landscape
        </h2>

        <div className="grid grid-cols-1 items-start gap-7 md:grid-cols-[1.05fr_0.95fr] md:gap-12">
          <div className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden border border-[#d8d4c8] bg-[#eae7de] md:aspect-[4/5]">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Finished side of the Portland backyard pair: wet concrete pavers, a low stone retaining wall and ferns along a cedar fence"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-[100%_50%]"
              />
            </div>
          </div>

          <div className="min-w-0">
            <div className="border border-[#d8d4c8] border-t-2 border-t-[#5f7a5c] bg-[#f7f5ef] px-5 py-6 md:px-10 md:pb-9 md:pt-10">
              <h3 className="m-0 mb-[18px] font-display text-[18px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#1e2a24] text-balance md:text-[clamp(1.125rem,1.5vw,1.375rem)]">
                Every quote is built from your property, not a package.
              </h3>

              {keyPoints.map((point) => (
                <p
                  key={point}
                  className="m-0 mb-[18px] font-body text-[16px] font-normal leading-[1.6] text-[#1e2a24] md:text-[clamp(1rem,1.1vw,1.0625rem)]"
                >
                  {point}
                </p>
              ))}

              <p className="m-0 font-body text-[14px] font-medium leading-[1.45] text-[#5f7a5c]">
                Portland metro. Patios, walls, planting, irrigation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

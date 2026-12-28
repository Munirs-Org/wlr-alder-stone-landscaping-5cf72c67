import React from "react";

const details = [
  { title: "Material", text: "Stone pavers and wall caps" },
  { title: "Plant palette", text: "Ferns and salal" },
  { title: "Problem solved", text: "Slope erosion and limited patio space" },
];

export default function WlrTemplatesLocalServicesDetails() {
  return (
    <section
      id="details"
      data-analytics-section="details"
      aria-labelledby="wlr-templates-local-services-details-heading"
      className="w-full bg-[#ffffff] py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <div className="w-full">
            <div className="w-full overflow-hidden border border-[#d8d4c8] bg-[#eae7de]">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Close view of wet stone paver joints in the finished Portland backyard."
                loading="eager"
                decoding="sync"
                className="block aspect-[4/5] w-full object-cover object-[70%_60%]"
              />
            </div>
          </div>

          <div className="min-w-0">
            <h2
              id="wlr-templates-local-services-details-heading"
              className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]"
            >
              Details
            </h2>
            <p className="mt-2 font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
              From the Portland backyard shown above.
            </p>

            <dl className="mt-8">
              {details.map((row) => (
                <div
                  key={row.title}
                  className="grid grid-cols-1 gap-2 border-b border-[#d8d4c8] py-5 md:grid-cols-[160px_1fr] md:gap-6"
                >
                  <dt className="font-body text-[13px] font-medium uppercase leading-[1.45] tracking-[0.01em] text-[#5f7a5c]">
                    {row.title}
                  </dt>
                  <dd className="min-w-0 break-words font-body text-[17px] leading-[1.6] text-[#1e2a24]">
                    {row.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

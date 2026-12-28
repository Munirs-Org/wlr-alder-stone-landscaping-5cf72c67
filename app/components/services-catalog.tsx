"use client";

import {
  useListing,
  ListingItems,
  ListingCard,
  ListingImage,
  ListingTitle,
} from "@/components/sections/listing-kit";

export default function ServicesCatalog() {
  const listing = useListing("services");
  const items = listing?.items ?? [];

  return (
    <section
      id="services-list"
      data-analytics-section="services-services-catalog"
      className="bg-[#f7f5ef] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="mb-10">
          <p className="mb-3 font-sans text-[clamp(0.8125rem,0.9vw,0.875rem)] font-medium uppercase tracking-[0.12em] text-[#5f7a5c]">
            WHAT WE DO
          </p>
          <h2 className="max-w-[20ch] font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] text-balance">
            Explore{" "}
            <span className="text-[#5f7a5c]">
              Outdoor Design And Landscaping Services
            </span>
          </h2>
          <p className="mt-3 max-w-[56ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
            What we design, build, and maintain, from a single cracked path to a
            full yard rebuild.
          </p>
        </div>

        <ListingItems listing={listing} className="border-t border-[#d8d4c8]">
          {items.map((item) => {
            const hasLink = Boolean(item.url);
            return (
              <ListingCard
                key={item.url ?? item.title}
                item={item}
                className="group grid grid-cols-1 items-center gap-4 border-b border-[#d8d4c8] py-6 transition-colors md:grid-cols-[280px_1fr_280px] md:gap-8 md:py-7 md:hover:bg-white"
              >
                <div className="w-full min-w-0">
                  <div className="mb-1.5 grid grid-cols-2 gap-[2px]">
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.08em] text-[#5f7a5c]">
                      Before
                    </span>
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.08em] text-[#5f7a5c]">
                      After
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-[2px] bg-[#f7f5ef]">
                    <div className="aspect-[4/3] w-full overflow-hidden border border-[#d8d4c8]">
                      <ListingImage
                        item={item}
                        className="h-full w-full object-cover object-left"
                      />
                    </div>
                    <div className="aspect-[4/3] w-full overflow-hidden border border-[#d8d4c8]">
                      <ListingImage
                        item={item}
                        className="h-full w-full object-cover object-right"
                      />
                    </div>
                  </div>
                </div>

                <div className="min-w-0">
                  <ListingTitle
                    item={item}
                    className="mb-1.5 font-display text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-[1.25] tracking-[-0.01em] text-[#1e2a24] transition-colors group-hover:text-[#5f7a5c]"
                  />
                  {item.excerpt ? (
                    <p className="font-sans text-[clamp(0.9375rem,1vw,1rem)] leading-[1.5] text-[#4a4f4a]">
                      {item.excerpt}
                    </p>
                  ) : null}
                  {hasLink ? (
                    <span className="mt-2.5 inline-flex items-center gap-1.5 font-sans text-[14px] font-medium text-[#5f7a5c]">
                      See details
                      <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform group-hover:translate-x-1"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  ) : null}
                </div>

                <div className="hidden w-[280px] md:block">
                  <div className="grid grid-cols-2 gap-[2px] bg-[#f7f5ef]">
                    <div className="aspect-[4/3] w-full overflow-hidden border border-[#d8d4c8]">
                      <ListingImage
                        item={item}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="aspect-[4/3] w-full overflow-hidden border border-[#d8d4c8]">
                      <ListingImage
                        item={item}
                        className="h-full w-full object-cover object-bottom"
                      />
                    </div>
                  </div>
                </div>
              </ListingCard>
            );
          })}
        </ListingItems>
      </div>
    </section>
  );
}

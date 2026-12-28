"use client";

import {
  useListing,
  ListingItems,
  ListingCard,
  ListingTitle,
} from "@/components/sections/listing-kit";

type AreaItem = {
  title?: string | null;
  categoryName?: string | null;
};

function isAcrossTheRiver(item: AreaItem) {
  const haystack = `${item.categoryName ?? ""} ${item.title ?? ""}`;
  return /across the river|,\s*WA\b|washington/i.test(haystack);
}

export default function ServiceAreasIndex() {
  const listing = useListing("service-areas");
  const items = (listing.items ?? []) as AreaItem[];

  const groups = [
    { heading: "In Oregon", items: items.filter((item) => !isAcrossTheRiver(item)) },
    { heading: "Across the river", items: items.filter((item) => isAcrossTheRiver(item)) },
  ].filter((group) => group.items.length > 0);

  return (
    <section
      id="service-areas-index"
      data-analytics-section="service-areas-index"
      className="bg-surface py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <p className="mb-3 font-body text-[13px] font-medium uppercase leading-[1.45] tracking-[0.08em] text-primary">
          Where we work
        </p>

        <h2 className="mb-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground text-balance">
          Explore Landscaping Service Areas
        </h2>

        <p className="mb-10 max-w-[62ch] font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-foreground">
          Alder &amp; Stone Landscaping serves homeowners and small commercial property managers
          across the Portland metro.
        </p>

        {groups.length > 0 ? (
          <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
            {groups.map((group) => (
              <div key={group.heading} className="min-w-0">
                <h3 className="border-b border-border pb-3 font-body text-[15px] font-medium leading-[1.45] text-primary">
                  {group.heading}
                </h3>

                <ListingItems listing={listing} className="flex flex-col">
                  {group.items.map((item, index) => (
                    <ListingCard
                      key={`${group.heading}-${index}`}
                      item={item as never}
                      className="group relative flex min-h-[56px] items-center justify-between gap-4 border-b border-border py-3.5 focus-within:outline focus-within:outline-2 focus-within:outline-offset-[3px] focus-within:outline-[#5f7a5c] md:py-4"
                    >
                      <ListingTitle
                        item={item as never}
                        className="min-w-0 font-body text-[17px] font-medium leading-snug text-foreground transition-colors duration-150 group-hover:text-primary md:text-[18px]"
                      />
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none shrink-0 text-primary transition-transform duration-150 ease-out group-hover:translate-x-1 motion-reduce:transition-none"
                      >
                        <path
                          d="M3 8h10M9 4l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </ListingCard>
                  ))}
                </ListingItems>
              </div>
            ))}
          </div>
        ) : null}

        <p className="max-w-none font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-foreground md:max-w-[65ch]">
          If your address sits just outside those areas, send it along with your quote request and
          we will tell you honestly whether we can serve it.
        </p>
      </div>
    </section>
  );
}

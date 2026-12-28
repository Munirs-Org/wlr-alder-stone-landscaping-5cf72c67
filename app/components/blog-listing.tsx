"use client";

import {
  useListing,
  ListingItems,
  ListingCard,
  ListingImage,
  ListingTitle,
} from "@/components/sections/listing-kit";

export default function BlogListing() {
  const listing = useListing("blog");
  const items = listing.items ?? [];

  return (
    <section
      id="latest-notes"
      data-analytics-section="blog-blog-listing"
      className="bg-[#f7f5ef] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="mb-7 md:mb-10">
          <p className="m-0 mb-3 font-sans text-[13px] font-medium uppercase leading-[1.45] tracking-[0.1em] text-[#4a6348]">
            Latest
          </p>
          <h2 className="m-0 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] text-balance">
            Explore Landscaping Blog
          </h2>
          <p className="m-0 mt-3 max-w-[52ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#575b52]">
            Notes from yards around the metro.
          </p>
        </div>

        {items.length === 0 ? (
          <p className="m-0 max-w-[52ch] font-sans text-[15px] leading-[1.6] text-[#575b52]">
            New notes from yards around the metro are on the way.
          </p>
        ) : (
          <ListingItems
            listing={listing}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
          >
            {items.map((item, index) => (
              <ListingCard
                key={item.url ?? index}
                item={item}
                className={[
                  "group relative flex flex-col gap-4 border border-[#d8d4c8] bg-white p-4 md:p-5",
                  "transition-[border-color,transform] duration-[160ms] ease-out",
                  "hover:-translate-y-0.5 hover:border-[#5f7a5c]",
                  "focus-within:outline focus-within:outline-2 focus-within:outline-offset-[3px] focus-within:outline-[#5f7a5c]",
                  "motion-reduce:transform-none motion-reduce:transition-none",
                  index === 0 ? "border-t-2 border-t-[#5f7a5c]" : "",
                ].join(" ")}
              >
                <div className="aspect-[4/3] w-full overflow-hidden border border-[#d8d4c8] bg-[#eae7de]">
                  <ListingImage
                    item={item}
                    className="block h-full w-full object-cover object-center"
                  />
                </div>

                <ListingTitle
                  item={item}
                  className={[
                    "m-0 font-display font-semibold leading-[1.25] tracking-[-0.01em] text-[#1e2a24]",
                    index === 0
                      ? "text-[1.25rem] md:text-[1.5rem]"
                      : "text-[1.25rem] md:text-[1.375rem]",
                  ].join(" ")}
                />

                {item.excerpt ? (
                  <p className="m-0 font-sans text-[15px] leading-[1.6] text-[#575b52]">
                    {item.excerpt}
                  </p>
                ) : null}

                <span className="mt-auto inline-flex min-h-[44px] items-center gap-2 font-sans text-[15px] font-medium leading-none text-[#1e2a24] underline decoration-[#5f7a5c] underline-offset-[3px] transition-colors duration-[160ms] ease-out group-hover:text-[#5f7a5c] motion-reduce:transition-none">
                  Read note
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path
                      d="M2 8h11M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </ListingCard>
            ))}
          </ListingItems>
        )}
      </div>
    </section>
  );
}

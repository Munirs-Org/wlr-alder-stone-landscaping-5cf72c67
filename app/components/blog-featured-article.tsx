import Link from "next/link";

export default function BlogFeaturedArticle() {
  return (
    <section
      id="featured-note"
      data-analytics-section="blog-featured-article"
      className="w-full bg-[#eae7de] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <p className="m-0 mb-6 font-sans text-[13px] font-medium uppercase leading-[1.45] tracking-[0.1em] text-[#4a6348]">
          Details
        </p>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <figure className="m-0 flex min-w-0 flex-col lg:col-span-7">
            <img
              src="/assets/images/01-brand-photo.webp"
              alt="Before and after of a Beaverton backyard: bare sloped soil replaced by a concrete paver patio, a low stone retaining wall, salal and ferns."
              loading="eager"
              decoding="sync"
              className="block aspect-[4/3] w-full min-h-[200px] border border-[#d8d4c8] bg-white object-cover object-center"
            />
            <div className="grid grid-cols-2 pt-3">
              <span className="font-sans text-[13px] font-medium uppercase leading-[1.45] tracking-[0.08em] text-[#575b52]">
                Before
              </span>
              <span className="font-sans text-[13px] font-medium uppercase leading-[1.45] tracking-[0.08em] text-[#575b52]">
                After
              </span>
            </div>
            <figcaption className="mt-2 font-sans text-[15px] leading-[1.6] text-[#575b52]">
              Beaverton. Concrete pavers, salal, ferns, slope erosion.
            </figcaption>
          </figure>

          <article className="flex min-w-0 flex-col border border-[#d8d4c8] border-t-2 border-t-[#5f7a5c] bg-white px-5 py-6 lg:col-span-5 lg:p-8">
            <h2 className="m-0 font-display text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[#1e2a24] text-balance lg:text-[clamp(1.5rem,2.2vw,2rem)]">
              How to Choose Patio Services
            </h2>
            <p className="mt-4 font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
              Every quote is built from your property, not a package. Square
              footage, grading, and drainage are priced from the measured site.
              Materials move the number: concrete pavers versus natural stone.
              We put the scope and the price in writing before work starts.
            </p>
            <hr className="my-6 border-0 border-t border-[#d8d4c8]" />
            <p className="m-0 font-sans text-[14px] leading-[1.5] text-[#575b52]">
              Beaverton. Concrete pavers, salal, ferns, slope erosion.
            </p>
            <Link
              href="/blog/how-to-choose-patio-services"
              data-track-action="blog_click"
              data-track-label="featured_note_read_the_note"
              className="mt-auto inline-flex min-h-[44px] items-center gap-2 self-start pt-5 font-sans text-[15px] font-medium leading-none text-[#1e2a24] underline decoration-[#5f7a5c] underline-offset-[3px] transition-colors hover:text-[#5f7a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] active:translate-y-px motion-reduce:transition-none"
            >
              Read the note
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M2 8h11M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

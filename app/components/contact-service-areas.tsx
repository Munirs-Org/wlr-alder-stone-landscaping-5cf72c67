import Link from "next/link";

const areas = [
  { title: "Portland, OR", href: "/service-areas/portland-or" },
  { title: "Beaverton, OR", href: "/service-areas/beaverton-or" },
  { title: "Lake Oswego, OR", href: "/service-areas/lake-oswego-or" },
  { title: "Tigard, OR", href: "/service-areas/tigard-or" },
  { title: "Vancouver, WA", href: "/service-areas/vancouver-wa" },
];

export default function ContactServiceAreas() {
  return (
    <section
      id="where-we-work"
      data-analytics-section="where-we-work"
      className="w-full bg-[#ffffff] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="flex items-center gap-5">
          <div className="min-w-0">
            <p className="mb-4 font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-[#4f6a4d]">
              Service areas
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]">
              Where We Work
            </h2>
          </div>
          <span
            aria-hidden="true"
            className="hidden h-[2px] w-14 shrink-0 bg-[#5f7a5c] md:block"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <figure className="m-0">
              <div className="aspect-[3/2] w-full overflow-hidden border border-[#d8d4c8] bg-[#eae7de]">
                <img
                  src="/assets/images/01-brand-photo.webp"
                  alt="A curved paver path wet with rain, lawn on the left and ferns along a mulch bed on the right"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "50% 50%" }}
                />
              </div>
              <figcaption className="mt-3 max-w-[44ch] text-[clamp(0.8125rem,0.9vw,0.875rem)] leading-[1.45] tracking-[0.01em] text-[#3f4a43]">
                A curved paver path after a Portland rain, lawn on the left and
                ferns along the mulch bed on the right.
              </figcaption>
            </figure>
          </div>

          <div className="md:col-span-5">
            <ul className="border-t border-[#d8d4c8]">
              {areas.map((area) => (
                <li key={area.href} className="border-b border-[#d8d4c8]">
                  <Link
                    href={area.href}
                    data-track-action="service_area_click"
                    data-track-label={`area_${area.href.split("/").pop()}`}
                    className="group flex min-h-[56px] items-center justify-between gap-4 px-1 py-4 transition-colors duration-200 hover:bg-[#f7f5ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5f7a5c]"
                  >
                    <span className="font-sans text-[17px] font-medium text-[#1e2a24] group-hover:text-[#4f6a4d]">
                      {area.title}
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="h-4 w-4 shrink-0 text-[#5f7a5c] transition-transform duration-200 group-hover:translate-x-1"
                    >
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-[44ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
              Alder &amp; Stone Landscaping serves homeowners and small
              commercial property managers across the Portland metro.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

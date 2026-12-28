import Link from "next/link";

const areas = [
  { title: "Portland, OR", href: "/service-areas/portland-or", slug: "portland-or" },
  { title: "Beaverton, OR", href: "/service-areas/beaverton-or", slug: "beaverton-or" },
  { title: "Lake Oswego, OR", href: "/service-areas/lake-oswego-or", slug: "lake-oswego-or" },
  { title: "Tigard, OR", href: "/service-areas/tigard-or", slug: "tigard-or" },
  { title: "Vancouver, WA", href: "/service-areas/vancouver-wa", slug: "vancouver-wa" },
];

export default function AboutWhereWeWork() {
  return (
    <section
      id="where-we-work"
      aria-labelledby="about-where-we-work-heading"
      data-analytics-section="where-we-work"
      className="relative bg-[#eae7de] py-0 pb-12 md:min-h-[clamp(560px,62vw,720px)] md:pb-0"
    >
      <div className="relative h-[300px] w-full md:absolute md:inset-0 md:z-0 md:h-full">
        <img
          src="/assets/images/01-brand-photo.webp"
          alt="Finished paver patio with a low retaining wall and ferns along a cedar fence"
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-[center_55%]"
        />
      </div>

      <div className="relative z-[2] mx-6 -mt-12 w-auto border border-[#d8d4c8] bg-white px-6 py-7 md:absolute md:bottom-12 md:left-[max(32px,calc((100vw-1200px)/2+32px))] md:mx-0 md:mt-0 md:w-[min(520px,calc(100%-64px))] md:p-10">
        <p
          className="mb-3 text-[12px] font-medium uppercase leading-[1.2] tracking-[0.12em] text-[#5f7a5c]"
          style={{ fontFamily: "var(--font-body, 'DM Sans'), 'DM Sans', sans-serif" }}
        >
          Service areas
        </p>

        <h2
          id="about-where-we-work-heading"
          className="text-balance text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.02em] text-[#1e2a24]"
          style={{
            fontFamily: "var(--font-display, 'Space Grotesk'), 'Space Grotesk', sans-serif",
            fontWeight: 600,
          }}
        >
          Where We Work
        </h2>

        <ul className="mt-6 grid grid-cols-1 gap-x-8 md:grid-cols-2">
          {areas.map((area) => (
            <li key={area.slug} className="min-w-0">
              <Link
                href={area.href}
                data-track-action="service_area_click"
                data-track-label={`area_${area.slug}`}
                className="flex items-center justify-between gap-4 border-b border-[#d8d4c8] py-3 text-[18px] font-medium leading-[1.3] text-[#1e2a24] no-underline transition-colors duration-200 hover:border-[#5f7a5c] hover:text-[#5f7a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] active:translate-y-px motion-reduce:transition-none md:text-[clamp(1.125rem,1.5vw,1.375rem)]"
                style={{ fontFamily: "var(--font-body, 'DM Sans'), 'DM Sans', sans-serif" }}
              >
                <span className="min-w-0 break-words underline decoration-[#5f7a5c] underline-offset-[6px]">
                  {area.title}
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="#5f7a5c"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </li>
          ))}
        </ul>

        <p
          className="mt-5 text-[15px] leading-[1.6] text-[#1e2a24]"
          style={{ fontFamily: "var(--font-body, 'DM Sans'), 'DM Sans', sans-serif" }}
        >
          Alder &amp; Stone Landscaping serves homeowners and small commercial property managers
          across the Portland metro.
        </p>
      </div>
    </section>
  );
}

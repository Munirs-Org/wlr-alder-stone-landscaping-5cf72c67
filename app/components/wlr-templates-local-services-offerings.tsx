import Link from "next/link";

type Offering = {
  title: string;
  text: string;
  href: string;
  position: string;
  alt: string;
};

const offerings: Offering[] = [
  {
    title: "Patio and paver installation",
    text: "Stone pavers and wall caps for wet winters and dry summers.",
    href: "/services/patio-and-paver-installation",
    position: "50% 50%",
    alt: "Before and after pair of the same Portland backyard: bare soil and cracked path on the left, stone paver patio with ferns on the right.",
  },
  {
    title: "Retaining walls",
    text: "Terraced walls that hold slopes and make usable outdoor rooms.",
    href: "/services/retaining-walls",
    position: "30% 60%",
    alt: "Before and after pair of the same Portland backyard: bare soil and cracked path on the left, stone paver patio with ferns on the right.",
  },
  {
    title: "Native planting design",
    text: "Ferns, salal, and drought-tolerant plants that settle in and stay.",
    href: "/services/native-planting-design",
    position: "70% 40%",
    alt: "Before and after pair of the same Portland backyard: bare soil and cracked path on the left, stone paver patio with ferns on the right.",
  },
  {
    title: "Irrigation setup",
    text: "Drip lines and smart scheduling for beds and lawns.",
    href: "/services/irrigation-setup",
    position: "50% 70%",
    alt: "Before and after pair of the same Portland backyard: bare soil and cracked path on the left, stone paver patio with ferns on the right.",
  },
  {
    title: "Seasonal lawn maintenance",
    text: "Cleanups, edging, and turf care through the year.",
    href: "/services/seasonal-lawn-maintenance",
    position: "40% 50%",
    alt: "Before and after pair of the same Portland backyard: bare soil and cracked path on the left, stone paver patio with ferns on the right.",
  },
  {
    title: "Sod and turf installation",
    text: "New lawns graded and laid for even growth.",
    href: "/services",
    position: "60% 50%",
    alt: "Before and after pair of the same Portland backyard: bare soil and cracked path on the left, stone paver patio with ferns on the right.",
  },
];

export default function WlrTemplatesLocalServicesOfferings() {
  return (
    <section
      id="offerings"
      data-analytics-section="offerings"
      className="w-full bg-[#f7f5ef] pt-16 pb-14 md:pt-24 md:pb-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]">
          Offerings
        </h2>
        <p className="mt-3 max-w-[60ch] font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
          Patio and paver installation across Portland, Beaverton, Lake Oswego,
          Tigard, and Vancouver, Washington.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {offerings.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              data-track-action="service_click"
              data-track-label={`service_${item.href.split("/").pop()}`}
              className="group flex flex-col gap-3 rounded-none border border-[#d8d4c8] bg-white p-4 no-underline transition-[border-color,transform] duration-150 ease-out hover:border-[#5f7a5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f7a5c] motion-reduce:transition-none"
            >
              <div className="relative aspect-[2/1] w-full overflow-hidden border border-[#d8d4c8] bg-[#eae7de]">
                <img
                  src="/assets/images/01-brand-photo.webp"
                  alt={item.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: item.position }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[#f7f5ef]"
                />
              </div>

              <h3 className="font-body text-[15px] leading-[1.4] font-medium text-[#1e2a24]">
                {item.title}
              </h3>
              <p className="font-body text-[13px] leading-[1.45] text-[#5c665f]">
                {item.text}
              </p>

              <span className="mt-auto inline-flex items-center gap-1.5 font-body text-[13px] leading-[1.45] text-[#5f7a5c]">
                See details
                <svg
                  aria-hidden="true"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                >
                  <path
                    d="M2 6h8M6.5 2.5 10 6l-3.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

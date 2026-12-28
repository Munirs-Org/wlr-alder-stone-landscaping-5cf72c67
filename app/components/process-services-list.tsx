import Link from "next/link";

type ServiceRow = {
  title: string;
  text: string;
  href?: string;
  slug?: string;
};

const rows: ServiceRow[] = [
  {
    title: "Custom patio and paver installation",
    text: "Wet stone pavers laid on compacted base with clean joints.",
    href: "/services/patio-and-paver-installation",
    slug: "patio-and-paver-installation",
  },
  {
    title: "Native drought tolerant planting",
    text: "Ferns, salal, and ornamental grasses that handle wet winters and dry summers.",
    href: "/services/native-planting-design",
    slug: "native-planting-design",
  },
  {
    title: "Sod and turf installation",
    text: "Fresh sod graded flush along entry walks and lawn edges.",
  },
  {
    title: "Retaining walls",
    text: "Gray block walls that stay plumb and terrace a slope.",
    href: "/services/retaining-walls",
    slug: "retaining-walls",
  },
  {
    title: "Seasonal yard cleanups",
    text: "Cutback beds, raked paths, and clear fence lines.",
  },
  {
    title: "Ongoing lawn maintenance",
    text: "Simple mowing and pruning schedules for low-maintenance yards.",
    href: "/services/seasonal-lawn-maintenance",
    slug: "seasonal-lawn-maintenance",
  },
  {
    title: "Irrigation setup",
    text: "Drip lines zoned to beds and lawn with trenching.",
    href: "/services/irrigation-setup",
    slug: "irrigation-setup",
  },
];

function ThumbPair() {
  return (
    <div className="grid w-full max-w-[320px] grid-cols-2 gap-[2px] overflow-hidden border border-[#d8d4c8] bg-[#f7f5ef] aspect-[8/3] md:max-w-none">
      <img
        src="/assets/images/01-brand-photo.webp"
        alt="Bare compacted soil in a backyard before patio installation."
        loading="eager"
        decoding="sync"
        className="h-full w-full object-cover aspect-[4/3]"
      />
      <img
        src="/assets/images/01-brand-photo.webp"
        alt="Before and after pair of the same Portland backyard."
        loading="eager"
        decoding="sync"
        className="h-full w-full object-cover aspect-[4/3]"
      />
    </div>
  );
}

function Arrow() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#5f7a5c"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="hidden justify-self-end md:block"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function ProcessServicesList() {
  return (
    <section
      id="services-list"
      aria-labelledby="process-services-list-heading"
      className="w-full bg-[#eae7de] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="mb-12">
          <p className="font-sans text-[12px] font-medium uppercase leading-[1.45] tracking-[0.12em] text-[#4f6a4c]">
            Services
          </p>
          <h2
            id="process-services-list-heading"
            className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] text-balance"
          >
            What We Design, Build, and Maintain
          </h2>
          <p className="mt-3 max-w-[60ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
            Before-and-after pairs from the same yard, captioned by material and planting.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-0 border-t border-[#d8d4c8]">
          {rows.map((row) => {
            const rowBase =
              "grid grid-cols-1 items-center gap-3 border-b border-[#d8d4c8] py-5 no-underline text-inherit transition-colors duration-150 md:grid-cols-[240px_1fr_32px] md:gap-7";

            const inner = (
              <>
                <ThumbPair />
                <div className="min-w-0">
                  <h3
                    className={`font-display text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-[1.25] tracking-[-0.01em] text-[#1e2a24] ${
                      row.href
                        ? "underline decoration-[#5f7a5c] underline-offset-[3px] md:no-underline md:group-hover:underline"
                        : ""
                    }`}
                  >
                    {row.title}
                  </h3>
                  <p className="mt-1 max-w-[60ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
                    {row.text}
                  </p>
                </div>
                {row.href ? <Arrow /> : null}
              </>
            );

            if (row.href) {
              return (
                <Link
                  key={row.title}
                  href={row.href}
                  data-track-action="service_click"
                  data-track-label={`service_${row.slug}`}
                  className={`group ${rowBase} bg-transparent hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] active:bg-[#f7f5ef]`}
                >
                  {inner}
                </Link>
              );
            }

            return (
              <div key={row.title} className={`${rowBase} bg-transparent`}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

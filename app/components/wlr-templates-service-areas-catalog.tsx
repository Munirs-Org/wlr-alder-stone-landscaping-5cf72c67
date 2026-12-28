import Link from "next/link";

type CatalogItem = {
  title: string;
  href?: string;
};

const ITEMS: CatalogItem[] = [
  { title: "Custom patio and paver installation", href: "/services/patio-and-paver-installation" },
  { title: "Native drought tolerant planting", href: "/services/native-planting-design" },
  { title: "Sod and turf installation" },
  { title: "Retaining walls", href: "/services/retaining-walls" },
  { title: "Seasonal yard cleanups" },
  { title: "Irrigation setup", href: "/services/irrigation-setup" },
  { title: "Ongoing lawn maintenance", href: "/services/seasonal-lawn-maintenance" },
];

const THUMB_SRC = "/assets/images/01-brand-photo.webp";
const THUMB_ALT =
  "Side-by-side pair of photographs of the same Portland backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence";

function Thumb() {
  return (
    <span className="relative block h-14 w-[88px] shrink-0 overflow-hidden border border-border md:h-[72px] md:w-[112px]">
      <img
        src={THUMB_SRC}
        alt={THUMB_ALT}
        loading="eager"
        decoding="sync"
        className="h-full w-full object-cover object-center"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-background"
      />
    </span>
  );
}

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0 text-primary md:h-4 md:w-4"
    >
      <path d="M3 8h10" />
      <path d="M9 4l4 4-4 4" />
    </svg>
  );
}

export default function WlrTemplatesServiceAreasCatalog() {
  return (
    <section
      id="offerings"
      data-analytics-section="offerings"
      className="w-full bg-surface py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="mb-6 grid gap-3 md:mb-8">
          <p className="font-body text-[12px] font-medium uppercase tracking-[0.12em] text-primary">
            Offerings
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.02em] text-foreground text-balance">
            What We Design, Build, and Maintain
          </h2>
        </div>

        <ul className="grid grid-cols-1 gap-0">
          {ITEMS.map((item) => {
            const rowBase =
              "grid grid-cols-[88px_1fr_20px] items-center gap-4 border-b border-border py-[14px] no-underline md:grid-cols-[112px_1fr_24px] md:gap-6 md:py-[18px]";
            const titleBase =
              "min-w-0 font-body text-[15px] font-medium leading-[1.4] text-foreground md:text-[clamp(1rem,1.1vw,1.0625rem)]";

            if (item.href) {
              return (
                <li key={item.title} className="min-w-0">
                  <Link
                    href={item.href}
                    data-track-action="service_click"
                    data-track-label={`service_${item.href.split("/").pop()}`}
                    className={`group ${rowBase} transition-colors duration-150 hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary active:translate-y-px motion-reduce:transition-none`}
                  >
                    <Thumb />
                    <span
                      className={`${titleBase} group-hover:underline group-hover:decoration-primary group-hover:underline-offset-[3px]`}
                    >
                      {item.title}
                    </span>
                    <Arrow />
                  </Link>
                </li>
              );
            }

            return (
              <li key={item.title} className="min-w-0">
                <div className={rowBase}>
                  <Thumb />
                  <span className={titleBase}>{item.title}</span>
                  <span aria-hidden="true" className="block h-3.5 w-3.5 md:h-4 md:w-4" />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

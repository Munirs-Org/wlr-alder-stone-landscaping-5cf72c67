import React from "react";

type PropertyRow = {
  number: string;
  title: string;
  href: string;
  trackLabel: string;
  built: string;
  planted: string;
  solved: string;
  beforeAlt: string;
  afterAlt: string;
};

const ROWS: PropertyRow[] = [
  {
    number: "01",
    title: "Beaverton",
    href: "/service-areas/beaverton-or",
    trackLabel: "area_beaverton-or",
    built: "Two terraced stone retaining walls.",
    planted: "Paver patio with native plantings.",
    solved: "Slope erosion and limited patio space.",
    beforeAlt:
      "Before photograph of a Beaverton backyard showing bare soil and a cracked concrete path beside a fence.",
    afterAlt:
      "After photograph of the same Beaverton backyard with terraced stone walls and a paver patio.",
  },
  {
    number: "02",
    title: "Lake Oswego",
    href: "/service-areas/lake-oswego-or",
    trackLabel: "area_lake-oswego-or",
    built: "Drought tolerant planting bed.",
    planted: "Ferns, salal, and ornamental grasses.",
    solved: "Drip irrigation replacing thirsty lawn.",
    beforeAlt:
      "Before photograph of a Lake Oswego yard with a thirsty lawn and bare planting beds.",
    afterAlt:
      "After photograph of the same Lake Oswego yard with a drought tolerant planting bed and drip lines.",
  },
  {
    number: "03",
    title: "Tigard",
    href: "/service-areas/tigard-or",
    trackLabel: "area_tigard-or",
    built: "New sod along the entry walk.",
    planted: "Seasonal cleanup and mowing schedule.",
    solved: "Patchy turf and an uneven entry path.",
    beforeAlt:
      "Before photograph of a Tigard entry walk with patchy turf and an uneven path.",
    afterAlt:
      "After photograph of the same Tigard entry walk with fresh sod and a level path.",
  },
];

const NOTES: string[] = [
  "Square footage, grading, and drainage are priced from the measured site.",
  "Materials move the number: concrete pavers versus natural stone, block versus boulder.",
  "Irrigation is priced by zone count and how far trenching has to run from the source.",
  "Planting cost depends on bed size, plant sizes at install, and how much soil needs replacing.",
  "Cleanups and maintenance are quoted by property size and visit frequency.",
];

const PHOTO_SRC = "/assets/images/01-brand-photo.webp";

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
    >
      <path
        d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
        stroke="#5f7a5c"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DefinitionRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="mt-2 border-t border-[#d8d4c8] pt-2">
      <p className="mb-0.5 font-body text-[12px] font-medium uppercase leading-[1.45] tracking-[0.08em] text-[#5f7a5c]">
        {label}
      </p>
      <p className="font-body text-[15px] leading-[1.5] text-[#1e2a24]">{value}</p>
    </div>
  );
}

export default function ServiceAreasPropertyChanges() {
  const leadNote = NOTES[0];
  const gridNotes = NOTES.slice(1);

  return (
    <section
      id="property-changes"
      aria-labelledby="property-changes-heading"
      className="bg-[#ffffff] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <h2
          id="property-changes-heading"
          className="mb-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] text-balance"
        >
          What Changes From One Property to the Next
        </h2>
        <p className="mb-10 max-w-[60ch] font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
          Every quote is built from your property, not a package.
        </p>

        <div>
          {ROWS.map((row, index) => (
            <a
              key={row.href}
              href={row.href}
              data-track-action="service_area_click"
              data-track-label={row.trackLabel}
              className={`group grid grid-cols-1 items-start gap-5 border-t border-[#d8d4c8] py-8 no-underline transition-colors duration-200 hover:border-[#5f7a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] motion-reduce:transition-none md:grid-cols-[8fr_4fr] md:gap-8${
                index === ROWS.length - 1 ? " border-b" : ""
              }`}
            >
              <div className="grid grid-cols-2 gap-[2px] border border-[#d8d4c8] bg-[#f7f5ef]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={PHOTO_SRC}
                    alt={row.beforeAlt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={PHOTO_SRC}
                    alt={row.afterAlt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>

              <div>
                <p className="mb-1 font-body text-[13px] font-medium uppercase leading-[1.45] tracking-[0.08em] text-[#5f7a5c]">
                  {row.number}
                </p>
                <h3 className="mb-4 inline-flex items-center gap-2 font-display text-[1.25rem] font-semibold leading-[1.25] tracking-[-0.01em] text-[#1e2a24] transition-colors duration-200 group-hover:text-[#5f7a5c] motion-reduce:transition-none md:text-[clamp(1.125rem,1.5vw,1.375rem)]">
                  {row.title}
                  <ArrowIcon />
                </h3>

                <DefinitionRow label="Built" value={row.built} />
                <DefinitionRow label="Planted" value={row.planted} />
                <DefinitionRow label="Solved" value={row.solved} />
              </div>
            </a>
          ))}
        </div>

        <p className="mt-8 mb-6 font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
          {leadNote}
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-12 md:gap-y-6">
          {gridNotes.map((note) => (
            <p
              key={note}
              className="border-t border-[#d8d4c8] pt-3 font-body text-[15px] leading-[1.5] text-[#1e2a24]"
            >
              {note}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

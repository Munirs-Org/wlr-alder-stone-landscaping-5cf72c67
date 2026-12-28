import { GeneratedImage_a53_about_craft_details_2 } from "../../components/generated-assets";

const details = [
  {
    title: "Raked paver joints",
    text: "Joint sand raked flush between pavers so the surface sheds water instead of pooling.",
  },
  {
    title: "Wall cap and level",
    text: "Cap stones set level along the retaining wall, checked with a spirit level before backfill.",
  },
  {
    title: "Salal and ferns",
    text: "Salal and sword fern planted into dark mulch beside the new paver edge.",
  },
];

export default function AboutCraftDetails() {
  return (
    <section
      id="craft-details"
      aria-labelledby="craft-details-heading"
      className="w-full border-t border-[#d8d4c8] bg-[var(--surface,#ffffff)] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <p className="mb-3 font-body text-[12px] font-medium uppercase leading-[1.2] tracking-[0.12em] text-[var(--primary,#5f7a5c)]">
          Craft
        </p>
        <h2
          id="craft-details-heading"
          className="max-w-[24ch] font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--foreground,#1e2a24)] [text-wrap:balance]"
        >
          Craft You Can See in the{" "}
          <span className="text-[var(--primary,#5f7a5c)]">Details</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          <figure className="m-0">
            <div className="aspect-[4/3] w-full overflow-hidden border border-[#d8d4c8]">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Wet stone pavers with raked gravel joints"
                loading="eager"
                decoding="sync"
                className="block h-full w-full object-cover object-center"
              />
            </div>
            <figcaption>
              <h3 className="mt-4 font-display text-[18px] font-semibold leading-[1.25] tracking-[-0.01em] text-[var(--foreground,#1e2a24)] md:text-[clamp(1.125rem,1.5vw,1.375rem)]">
                {details[0].title}
              </h3>
              <p className="mt-1.5 font-body text-[15px] leading-[1.5] text-[#4a554e]">
                {details[0].text}
              </p>
            </figcaption>
          </figure>

          <figure className="m-0">
            <div className="aspect-[4/3] w-full overflow-hidden border border-[#d8d4c8]">
              <GeneratedImage_a53_about_craft_details_2 className="h-full w-full object-cover" />
            </div>
            <figcaption>
              <h3 className="mt-4 font-display text-[18px] font-semibold leading-[1.25] tracking-[-0.01em] text-[var(--foreground,#1e2a24)] md:text-[clamp(1.125rem,1.5vw,1.375rem)]">
                {details[1].title}
              </h3>
              <p className="mt-1.5 font-body text-[15px] leading-[1.5] text-[#4a554e]">
                {details[1].text}
              </p>
            </figcaption>
          </figure>

          <figure className="m-0">
            <div className="aspect-[4/3] w-full overflow-hidden border border-[#d8d4c8]">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Salal and sword fern planted into dark mulch beside a new paver edge"
                loading="eager"
                decoding="sync"
                className="block h-full w-full object-cover object-[70%_60%]"
              />
            </div>
            <figcaption>
              <h3 className="mt-4 font-display text-[18px] font-semibold leading-[1.25] tracking-[-0.01em] text-[var(--foreground,#1e2a24)] md:text-[clamp(1.125rem,1.5vw,1.375rem)]">
                {details[2].title}
              </h3>
              <p className="mt-1.5 font-body text-[15px] leading-[1.5] text-[#4a554e]">
                {details[2].text}
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

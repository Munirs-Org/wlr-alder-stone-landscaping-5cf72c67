import {
  GeneratedImage_a53_about__features_1,
  GeneratedImage_a53_about__features_2_1,
  GeneratedImage_a53_about__features_2_2,
  GeneratedImage_a53_about__features_2_3,
  GeneratedImage_a53_about__features_3_1,
} from "../../components/generated-assets";

export default function AboutStory() {
  return (
    <section
      id="story"
      data-analytics-section="about-story"
      className="bg-background py-[clamp(72px,8vw,112px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <p className="mb-3 font-body text-[12px] font-medium uppercase leading-[1.2] tracking-[0.12em] text-primary">
          Our story
        </p>

        <h2 className="max-w-[720px] text-balance font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground md:text-[clamp(1.75rem,3vw,2.5rem)]">
          About Alder &amp; Stone Landscaping Story
        </h2>

        <p className="mt-3 max-w-[640px] font-body text-[18px] leading-[1.5] text-foreground md:text-[clamp(1.125rem,1.4vw,1.25rem)]">
          Built around the way the Northwest grows.
        </p>

        <div className="mt-10 grid grid-cols-1 items-start gap-7 md:grid-cols-[7fr_5fr] md:gap-12">
          <figure className="m-0 min-w-0">
            <img
              src="/assets/images/01-brand-photo.webp"
              alt="Salal leaves and sword fern fronds growing over dark soil beside a black irrigation line"
              loading="eager"
              decoding="sync"
              className="block aspect-[4/3] w-full border border-border object-cover object-center"
            />
            <figcaption className="mt-[10px] font-body text-[13px] leading-[1.45] text-[#4a554e]">
              Salal and sword fern over dark soil beside a black irrigation line.
            </figcaption>

            <div className="mt-6 grid grid-cols-3 gap-2">
              <div className="aspect-square overflow-hidden border border-border">
                <GeneratedImage_a53_about__features_1 className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square overflow-hidden border border-border">
                <GeneratedImage_a53_about__features_2_1 className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square overflow-hidden border border-border">
                <GeneratedImage_a53_about__features_2_2 className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square overflow-hidden border border-border">
                <GeneratedImage_a53_about__features_2_3 className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square overflow-hidden border border-border">
                <GeneratedImage_a53_about__features_3_1 className="h-full w-full object-cover" />
              </div>
            </div>
          </figure>

          <div className="min-w-0">
            <p className="max-w-[44ch] font-body text-[16px] leading-[1.6] text-foreground md:text-[clamp(1rem,1.1vw,1.0625rem)]">
              Wet winters and dry summers punish the wrong plant list, so we build
              around natives and drought-tolerant species that handle both.
            </p>

            <hr className="my-6 border-0 border-t border-border" />

            <p className="max-w-[44ch] font-body text-[16px] leading-[1.6] text-foreground md:text-[clamp(1rem,1.1vw,1.0625rem)]">
              We work on residential yards and small commercial properties, and we
              treat both the same way: measured plans, tidy sites, and finishes
              that last.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

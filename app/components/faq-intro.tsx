export default function FaqIntro() {
  return (
    <section
      id="faq-intro"
      aria-labelledby="faq-intro-heading"
      className="w-full bg-[#ffffff] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-x-12 md:gap-y-10">
          {/* Left column: text block (5 of 12 tracks) */}
          <div className="md:col-span-5">
            <p className="font-sans text-[13px] font-medium uppercase tracking-[0.14em] text-[#5f7a5c]">
              Before the first visit
            </p>
            <h2
              id="faq-intro-heading"
              className="mt-3 max-w-[18ch] font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]"
            >
              Questions We Hear Before the First Visit
            </h2>
            <p className="mt-5 max-w-[44ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]/80">
              Most people call us with the same handful of questions. Here are the
              short answers we give on the phone, before anyone drives out to the
              yard.
            </p>
          </div>

          {/* Right column: side-by-side detail photo pair (7 of 12 tracks) */}
          <div className="grid grid-cols-2 gap-3 md:col-span-7 md:gap-6">
            <figure className="m-0">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Close view of wet grey stone pavers with dark joints between them"
                loading="eager"
                decoding="sync"
                className="block aspect-[4/3] w-full min-h-[120px] min-w-[120px] border border-[#d8d4c8] bg-[#eae7de] object-cover object-center"
              />
              <figcaption className="mt-3">
                <span className="block font-sans text-[13px] font-medium leading-[1.45] tracking-[0.01em] text-[#1e2a24]">
                  Wet stone joints
                </span>
                <span className="mt-1 block font-sans text-[13px] font-normal leading-[1.45] text-[#1e2a24]/70">
                  Pavers set tight and level so water sheds off the patio instead of
                  pooling against the house.
                </span>
              </figcaption>
            </figure>

            <figure className="m-0">
              <img
                src="/assets/images/01-brand-photo.webp"
                alt="Fern fronds tucked along a shaded fence line in a Portland yard"
                loading="eager"
                decoding="sync"
                className="block aspect-[4/3] w-full min-h-[120px] min-w-[120px] border border-[#d8d4c8] bg-[#eae7de] object-cover object-[75%_50%]"
              />
              <figcaption className="mt-3">
                <span className="block font-sans text-[13px] font-medium leading-[1.45] tracking-[0.01em] text-[#1e2a24]">
                  Fern fronds
                </span>
                <span className="mt-1 block font-sans text-[13px] font-normal leading-[1.45] text-[#1e2a24]/70">
                  Ferns tucked along the fence line, where shade and a little
                  moisture keep them happy.
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ServiceAreasBeavertonBeforeAfter() {
  return (
    <section
      id="beaverton-before-after"
      aria-labelledby="beaverton-before-after-heading"
      className="w-full bg-[#f7f5ef] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <p className="mb-2 font-body text-[13px] font-medium uppercase leading-[1.45] tracking-[0.08em] text-[#4a6348]">
          Before and after
        </p>
        <h2
          id="beaverton-before-after-heading"
          className="m-0 mb-2 font-display text-[clamp(1.75rem,8vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] text-balance md:text-[clamp(1.75rem,3vw,2.5rem)]"
        >
          Before and after in Beaverton
        </h2>
        <p className="m-0 mb-8 max-w-[65ch] font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
          Stone retaining walls and native plantings
        </p>

        <div className="border border-[#d8d4c8] bg-[#f7f5ef]">
          <img
            src="/assets/images/01-brand-photo.webp"
            alt="Before and after pair of the same Beaverton backyard: left, bare compacted soil and an old cracked concrete path beside a plain fence; right, stone retaining walls and native plantings in place."
            loading="eager"
            decoding="sync"
            className="block aspect-[8/3] w-full object-cover object-[center_50%]"
          />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-[2px]">
          <div className="min-w-0">
            <p className="m-0 mb-1 font-body text-[13px] font-medium uppercase leading-[1.45] tracking-[0.08em] text-[#4a6348]">
              Before
            </p>
            <p className="m-0 font-body text-[14px] font-medium leading-[1.45] text-[#1e2a24] md:text-[16px]">
              Beaverton
            </p>
          </div>
          <div className="min-w-0">
            <p className="m-0 mb-1 font-body text-[13px] font-medium uppercase leading-[1.45] tracking-[0.08em] text-[#4a6348]">
              After
            </p>
            <p className="m-0 font-body text-[14px] font-medium leading-[1.45] text-[#1e2a24] md:text-[16px]">
              Stone retaining walls and native plantings
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

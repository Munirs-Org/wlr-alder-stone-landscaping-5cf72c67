const STEPS = [
  {
    number: "1.",
    title: "Free quote visit",
    text: "We measure the yard and discuss goals.",
  },
  {
    number: "2.",
    title: "Written proposal",
    text: "You receive a clear scope and fixed quote.",
  },
  {
    number: "3.",
    title: "Site prep and build",
    text: "Our crew prepares the site and installs the design.",
  },
  {
    number: "4.",
    title: "Walkthrough and handoff",
    text: "We review the finished work together.",
  },
  {
    number: "5.",
    title: "Ongoing care",
    text: "We provide practical maintenance guidance.",
  },
];

const ROW_START = [
  "md:row-start-1",
  "md:row-start-1",
  "md:row-start-2",
  "md:row-start-2",
  "md:row-start-3",
];

export default function WlrTemplatesServicesProcessSteps() {
  return (
    <section
      id="process-steps"
      aria-labelledby="process-steps-heading"
      className="bg-[#eae7de] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <p className="m-0 mb-3 font-body text-[13px] font-medium uppercase tracking-[0.08em] text-[#5f7a5c]">
          Process
        </p>
        <h2
          id="process-steps-heading"
          className="m-0 mb-12 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.02em] text-[#1e2a24] text-balance"
        >
          How a Project Moves From Idea to Yard
        </h2>

        <div className="grid grid-cols-1 gap-0 md:grid-cols-[1fr_1px_1fr] md:grid-rows-[repeat(3,auto)]">
          <div
            aria-hidden="true"
            className="hidden bg-[#d8d4c8] md:col-start-2 md:row-start-1 md:row-span-3 md:block"
          />

          {STEPS.map((step, index) => {
            const isLeftColumn = index % 2 === 0;
            const isLastInColumn = index === 3 || index === 4;
            const isOffsetStep = index === 1;

            const stepClasses = [
              "border-b border-b-[#d8d4c8] border-l-2 border-l-[#5f7a5c] py-6 pl-5 pr-0 text-left",
              isLeftColumn ? "md:col-start-1" : "md:col-start-3",
              ROW_START[index],
              "md:px-9",
              isOffsetStep ? "md:pt-[100px] md:pb-7" : "md:py-7",
              isLeftColumn
                ? "md:border-l-0 md:border-r-2 md:border-r-[#5f7a5c] md:text-right"
                : "md:border-l-2 md:border-l-[#5f7a5c] md:border-r-0 md:text-left",
              isLastInColumn ? "md:border-b-0" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <div key={step.number} className={stepClasses}>
                <div
                  className={
                    isLeftColumn ? "max-w-[34ch] md:ml-auto" : "max-w-[34ch]"
                  }
                >
                  <p className="m-0 mb-2 font-body text-[14px] font-medium leading-[1.3] tabular-nums text-[#5f7a5c]">
                    {step.number}
                  </p>
                  <h3 className="m-0 mb-2 font-display text-[clamp(1.125rem,1.5vw,1.375rem)] leading-[1.25] tracking-[-0.01em] text-[#1e2a24]">
                    {step.title}
                  </h3>
                  <p className="m-0 font-body text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
                    {step.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

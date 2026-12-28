import React from "react";

type Step = {
  number: string;
  title: string;
  text: string;
  image: string;
  alt: string;
};

const STEPS: Step[] = [
  {
    number: "01",
    title: "Site Walk & Measurements",
    text: "We walk the property with you, talk through how you want to use the space, and take measurements and photos.",
    image: "/assets/images/01-brand-photo.webp",
    alt: "A tape measure and a clipboard resting on wet stone pavers.",
  },
  {
    number: "02",
    title: "Scope & Layout",
    text: "A scope, a layout sketch, material and plant choices, and a line-item price so you can compare options.",
    image: "/assets/images/01-brand-photo.webp",
    alt: "A tape measure and a clipboard resting on wet stone pavers.",
  },
  {
    number: "03",
    title: "Grading & Base Prep",
    text: "We handle grading, base prep, drainage, and installation, keeping the work area tidy and access clear.",
    image: "/assets/images/01-brand-photo.webp",
    alt: "A tape measure and a clipboard resting on wet stone pavers.",
  },
  {
    number: "04",
    title: "Install & Walkthrough",
    text: "We review the finished work together, show you how the irrigation is zoned, and leave care notes.",
    image: "/assets/images/01-brand-photo.webp",
    alt: "A tape measure and a clipboard resting on wet stone pavers.",
  },
  {
    number: "05",
    title: "Seasonal Care",
    text: "If you want it, we roll the yard onto a seasonal cleanup or maintenance schedule.",
    image: "/assets/images/01-brand-photo.webp",
    alt: "A tape measure and a clipboard resting on wet stone pavers.",
  },
];

export default function ProcessSteps() {
  return (
    <section
      id="process-steps"
      aria-labelledby="process-steps-heading"
      className="w-full bg-[#ffffff] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <header className="mb-8 md:mb-14">
          <p className="font-sans text-[12px] font-medium uppercase leading-[1.45] tracking-[0.12em] text-[#4f6a4c]">
            Explore Landscape Design Build Process
          </p>
          <h2
            id="process-steps-heading"
            className="mt-3 max-w-[18ch] font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] text-balance"
          >
            How a Project Moves From Idea to Yard
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-0">
          {STEPS.map((step, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={step.number}
                className="grid grid-cols-1 items-center gap-6 border-t-2 border-[#5f7a5c] py-8 md:grid-cols-2 md:gap-12 md:py-10"
              >
                <div
                  className={
                    isEven
                      ? "flex items-start gap-5 md:col-start-2 md:row-start-1"
                      : "flex items-start gap-5 md:col-start-1 md:row-start-1"
                  }
                >
                  <span
                    aria-hidden="true"
                    className="min-w-[48px] font-display text-[clamp(1.75rem,2.5vw,2.25rem)] font-semibold leading-none tabular-nums text-[#5f7a5c]"
                  >
                    {step.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-[1.25] tracking-[-0.01em] text-[#1e2a24] text-balance">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 max-w-[46ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
                      {step.text}
                    </p>
                  </div>
                </div>

                <div
                  className={
                    isEven
                      ? "aspect-[3/2] w-full overflow-hidden border border-[#d8d4c8] bg-[#eae7de] md:col-start-1 md:row-start-1"
                      : "aspect-[3/2] w-full overflow-hidden border border-[#d8d4c8] bg-[#eae7de] md:col-start-2 md:row-start-1"
                  }
                >
                  <img
                    src={step.image}
                    alt={step.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

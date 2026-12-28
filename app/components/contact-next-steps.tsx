import {
  GeneratedImage_a53_contact__contact_1,
  GeneratedImage_a53_contact__features_2_1,
} from "../../components/generated-assets";

const steps = [
  {
    number: "01",
    title: "You send the address and idea",
    text: "Tell us where the yard is and what you want to change. The address and a sentence are enough to start.",
  },
  {
    number: "02",
    title: "We walk the yard with you",
    text: "We reply to set a time, look at drainage, slope and what is already growing, and talk through options that suit the space.",
  },
  {
    number: "03",
    title: "You get a written scope",
    text: "Material, plant palette and the problem each part solves, in plain language, before anything is scheduled.",
  },
];

export default function ContactNextSteps() {
  return (
    <section
      id="what-happens-next"
      aria-labelledby="contact-next-steps-heading"
      className="w-full bg-[#eae7de] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <p className="mb-4 font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-[#4f6a4d]">
          The next steps
        </p>

        <div className="flex items-center gap-5">
          <h2
            id="contact-next-steps-heading"
            className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]"
          >
            What happens{" "}
            <span className="text-[#5f7a5c]">after you send it</span>
          </h2>
          <span
            aria-hidden="true"
            className="hidden h-[2px] w-14 shrink-0 bg-[#5f7a5c] md:block"
          />
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 md:mt-14 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.number} className="border-t-2 border-[#5f7a5c] pt-6">
              <span className="font-display text-[13px] font-semibold tracking-[0.08em] text-[#4f6a4d] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-[1.25] tracking-[-0.01em] text-[#1e2a24] [text-wrap:balance]">
                {step.title}
              </h3>
              <p className="mt-3 font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24] md:max-w-[38ch]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid grid-cols-1 gap-[2px] border border-[#d8d4c8] bg-[#f7f5ef] sm:grid-cols-2 md:mt-16">
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#eae7de]">
            <GeneratedImage_a53_contact__contact_1
              className="h-full w-full object-cover"
              loading="eager"
              decoding="sync"
            />
          </div>
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#eae7de]">
            <GeneratedImage_a53_contact__features_2_1
              className="h-full w-full object-cover"
              loading="eager"
              decoding="sync"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

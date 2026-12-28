const SERVICES = [
  "Custom patio and paver installation",
  "Native drought-tolerant planting",
  "Sod and turf installation",
  "Retaining walls",
  "Seasonal yard cleanups",
  "Ongoing lawn maintenance",
  "Irrigation setup",
];

const REASONS = [
  {
    title: "We design for the climate you actually live in.",
    body: "Wet winters and dry summers punish the wrong plant list, so we build around natives and drought-tolerant species that handle both.",
  },
  {
    title: "One crew from plan to care.",
    body: "The people who draw the layout are the people who build it and the people who come back to maintain it.",
  },
  {
    title: "Craft in the details you notice daily.",
    body: "Straight paver lines, walls that stay plumb, clean edges where bed meets lawn.",
  },
  {
    title: "Low-maintenance by default.",
    body: "Every layout is planned so mowing, watering, and pruning stay simple for years.",
  },
];

const PROJECTS = [
  {
    place: "Beaverton",
    lines: [
      "Two terraced stone retaining walls",
      "Paver patio with native plantings",
      "Slope erosion and limited patio space",
    ],
  },
  {
    place: "Lake Oswego",
    lines: [
      "Drought-tolerant planting bed",
      "Ferns, salal, and ornamental grasses",
      "Drip irrigation replacing thirsty lawn",
    ],
  },
  {
    place: "Tigard",
    lines: [
      "New sod along the entry walk",
      "Seasonal cleanup and mowing schedule",
      "Patchy turf and an uneven entry path",
    ],
  },
];

const STEPS = [
  {
    title: "Free quote visit",
    body: "We walk the property with you, talk through how you want to use the space, and take measurements and photos.",
  },
  {
    title: "Written proposal",
    body: "A scope, a layout sketch, material and plant choices, and a line-item price so you can compare options.",
  },
  {
    title: "Site prep and build",
    body: "We handle grading, base prep, drainage, and installation, keeping the work area tidy and access clear.",
  },
  {
    title: "Walkthrough and handoff",
    body: "We review the finished work together, show you how the irrigation is zoned, and leave care notes.",
  },
  {
    title: "Ongoing care",
    body: "If you want it, we roll the yard onto a seasonal cleanup or maintenance schedule.",
  },
];

const COST_FACTORS = [
  {
    lead: "Every quote is built from your property, not a package.",
    rest: "",
  },
  {
    lead: "Square footage, grading, and drainage",
    rest: " are priced from the measured site.",
  },
  {
    lead: "Materials move the number:",
    rest: " concrete pavers versus natural stone, block versus boulder.",
  },
  {
    lead: "Planting cost",
    rest: " depends on bed size, plant sizes at install, and how much soil needs to be rebuilt.",
  },
  {
    lead: "Irrigation is priced by zone count",
    rest: " and how far trenching has to run from the water source.",
  },
  {
    lead: "Cleanups and maintenance",
    rest: " are quoted by property size and visit frequency, so a small yard and a large one are not priced the same way.",
  },
  {
    lead: "We put the scope and the price in writing",
    rest: " before work starts, and we tell you when a change would affect the total.",
  },
];

const FAQS = [
  {
    q: "Do you charge for the quote?",
    a: "No, the initial site visit and written proposal are free, with no obligation.",
  },
  {
    q: "How long does a patio or retaining wall take?",
    a: "Most patios run several days to a week depending on size, base prep, and drainage; walls depend on length and height. Your proposal includes a timeline.",
  },
  {
    q: "Can you work with a slope?",
    a: "Yes. Terraced retaining walls and graded beds are one of the most common reasons people call us.",
  },
  {
    q: "Do you handle both design and installation?",
    a: "Yes, we plan the layout and plant list, then build it with our own crew.",
  },
  {
    q: "Do you take on commercial properties?",
    a: "Yes. Small commercial sites in the metro run on the same cleanup and maintenance schedules as residential yards.",
  },
];

const PRIMARY_BTN =
  "inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[var(--color-primary)] px-5 py-3 text-[15px] font-medium text-[var(--color-primary-foreground)] transition-colors hover:bg-[var(--color-neutral-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--color-primary)]";

const DISPLAY = "[font-family:var(--font-display)]";

const EYEBROW =
  "font-body text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--color-primary)]";

const CAPTION =
  "font-body text-[clamp(0.8125rem,0.9vw,0.875rem)] leading-[1.45] tracking-[0.01em] text-[var(--color-foreground)]";

const BODY_TEXT = "font-body text-[var(--color-foreground)]";

export default function HomeOverview() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-foreground)] [font-family:var(--font-body)]">
      {/* Hero */}
      <section data-analytics-section="hero" className="relative w-full">
        <div className="relative h-[56vh] min-h-[380px] w-full overflow-hidden border-b border-[var(--color-border)] md:h-[76vh] md:min-h-[560px]">
          <img
            src="/assets/images/01-brand-photo.webp"
            alt="Before and after pair of the same Portland backyard: bare compacted soil and a cracked concrete path on the left, a finished paver patio with native plantings on the right"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="mx-auto max-w-[1200px] px-6 pb-[clamp(48px,6vw,80px)] md:px-8">
          <div className="relative z-10 -mt-16 max-w-[560px] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 md:-mt-[220px] md:p-10">
            <p className={EYEBROW}>Portland, OR</p>
            <h1
              className={`mt-3 text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.025em] [text-wrap:balance] ${DISPLAY}`}
            >
              Landscaping Company in Portland
            </h1>
            <p className="mt-5 max-w-[46ch] text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[var(--color-foreground)]">
              Custom patios, native plantings, retaining walls, and irrigation,
              designed, built, and maintained by one crew across the Portland
              metro.
            </p>
            <button
              type="button"
              data-open-quote="Landscape Design and Build"
              data-track-label="hero_request_quote"
              className={`mt-7 ${PRIMARY_BTN}`}
            >
              Request a Free Quote
            </button>
          </div>
        </div>
      </section>

      {/* What We Design, Build, and Maintain */}
      <section className="w-full border-t border-[var(--color-border)] bg-[var(--color-surface)] py-[clamp(72px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="max-w-[900px]">
            <h2
              className={`text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] [text-wrap:balance] ${DISPLAY}`}
            >
              What We Design, Build, and Maintain
            </h2>
            <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li
                  key={service}
                  className="border-t border-[var(--color-border)] py-4 text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.5]"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why Portland Yards Choose Alder & Stone */}
      <section className="w-full bg-[var(--color-background)] py-[clamp(72px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="max-w-[760px]">
            <h2
              className={`text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] [text-wrap:balance] ${DISPLAY}`}
            >
              Why Portland Yards Choose Alder &amp; Stone
            </h2>
            <div className="mt-8">
              {REASONS.map((reason) => (
                <div
                  key={reason.title}
                  className="border-t border-[var(--color-border)] py-6"
                >
                  <h3
                    className={`text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-[1.25] tracking-[-0.01em] ${DISPLAY}`}
                  >
                    {reason.title}
                  </h3>
                  <p
                    className={`mt-2 max-w-[52ch] text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] ${BODY_TEXT}`}
                  >
                    {reason.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Work Around the Metro */}
      <section className="w-full border-t border-[var(--color-border)] bg-[var(--color-surface)] py-[clamp(72px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <h2
            className={`text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] [text-wrap:balance] ${DISPLAY}`}
          >
            Recent Work Around the Metro
          </h2>

          <div className="mt-10 space-y-10">
            {PROJECTS.map((project) => (
              <article
                key={project.place}
                className="border-t border-[var(--color-border)] pt-8"
              >
                <h3
                  className={`text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-[1.25] tracking-[-0.01em] ${DISPLAY}`}
                >
                  {project.place}
                </h3>
                <ul
                  className={`mt-3 max-w-[60ch] space-y-1.5 text-[clamp(0.9375rem,1vw,1rem)] leading-[1.5] ${BODY_TEXT}`}
                >
                  {project.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How a Project Moves From Idea to Yard */}
      <section className="w-full bg-[var(--color-surface-alt)] py-[clamp(72px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <h2
            className={`text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] [text-wrap:balance] ${DISPLAY}`}
          >
            How a Project Moves From Idea to Yard
          </h2>

          <ol className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className={`border-t-2 border-[var(--color-primary)] pt-5 ${
                  index % 2 === 1 ? "md:mt-14" : ""
                }`}
              >
                <p
                  className={`font-body text-[12px] font-medium tabular-nums tracking-[0.12em] text-[var(--color-primary)]`}
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3
                  className={`mt-2 text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-[1.25] tracking-[-0.01em] ${DISPLAY}`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-2 max-w-[52ch] text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] ${BODY_TEXT}`}
                >
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What Shapes the Cost of Your Landscape */}
      <section className="w-full bg-[var(--color-background)] py-[clamp(72px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <h2
            className={`text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] [text-wrap:balance] ${DISPLAY}`}
          >
            What Shapes the Cost of Your Landscape
          </h2>

          <ul className="mt-10 max-w-[820px]">
            {COST_FACTORS.map((factor) => (
              <li
                key={factor.lead}
                className="border-t border-[var(--color-border)] py-4 text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6]"
              >
                <strong className="font-semibold">{factor.lead}</strong>
                {factor.rest}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Where We Work */}
      <section className="w-full border-y border-[var(--color-border)] bg-[var(--color-surface)] py-[clamp(56px,7vw,96px)]">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 md:grid-cols-3 md:gap-12 md:px-8">
          <h2
            className={`text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.15] tracking-[-0.02em] [text-wrap:balance] ${DISPLAY}`}
          >
            Where We Work
          </h2>

          <div>
            <h3
              className={`text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-[1.25] tracking-[-0.01em] ${DISPLAY}`}
            >
              In Oregon
            </h3>
            <p
              className={`mt-2 text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] ${BODY_TEXT}`}
            >
              Portland, Beaverton, Lake Oswego, and Tigard
            </p>
          </div>

          <div>
            <h3
              className={`text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold leading-[1.25] tracking-[-0.01em] ${DISPLAY}`}
            >
              Across the river
            </h3>
            <p
              className={`mt-2 text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] ${BODY_TEXT}`}
            >
              Vancouver, Washington
            </p>
          </div>

          <p
            className={`max-w-[70ch] text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] md:col-span-3 ${BODY_TEXT}`}
          >
            Alder &amp; Stone Landscaping serves homeowners and small commercial
            property managers across the Portland metro. If your address sits
            just outside those areas, send it along with your quote request and
            we will tell you honestly whether we can serve it.
          </p>
        </div>
      </section>

      {/* Built Around the Way the Northwest Grows */}
      <section className="w-full bg-[var(--color-background)] py-[clamp(72px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <h2
            className={`text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] [text-wrap:balance] ${DISPLAY}`}
          >
            Built Around the Way the Northwest Grows
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-14">
            <p className="max-w-[52ch] text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6]">
              Our approach starts with a simple idea: a yard should look better
              every year without demanding more from you each year. That means
              choosing plants that belong here, building hardscape that drains
              and holds through wet winters, and laying out spaces that are easy
              to live with.
            </p>
            <p className="max-w-[52ch] text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6]">
              We work on residential yards and small commercial properties, and
              we treat both the same way: measured plans, tidy sites, and
              finishes that last.
            </p>
          </div>
        </div>
      </section>

      {/* Questions We Hear Before the First Visit */}
      <section className="w-full border-t border-[var(--color-border)] bg-[var(--color-surface)] py-[clamp(72px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <h2
            className={`text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] [text-wrap:balance] ${DISPLAY}`}
          >
            Questions We Hear Before the First Visit
          </h2>

          <div className="mt-10 max-w-[820px]">
            {FAQS.map((faq, index) => (
              <details
                key={faq.q}
                className="group border-t border-[var(--color-border)] py-5"
              >
                <summary
                  data-track-label={`faq_${index}`}
                  className="flex cursor-pointer list-none items-start justify-between gap-6 text-[clamp(1.0625rem,1.3vw,1.25rem)] font-semibold leading-[1.35] [font-family:var(--font-display)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--color-primary)]"
                >
                  <span>{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[var(--color-primary)] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p
                  className={`mt-3 max-w-[70ch] text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] ${BODY_TEXT}`}
                >
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Request a Free Landscape Quote */}
      <section className="w-full bg-[var(--color-surface-alt)] py-[clamp(72px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="max-w-[720px]">
            <h2
              className={`text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] [text-wrap:balance] ${DISPLAY}`}
            >
              Request a Free Landscape Quote
            </h2>
            <p className="mt-5 max-w-[52ch] text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6]">
              Tell us the address, a rough idea of what you want to change, and
              whether you are thinking patio, planting, walls, irrigation, or
              ongoing care. We will set up a time to walk the property and
              follow up with a written scope and price.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote="Landscape Design and Build"
                data-track-label="closing_request_quote"
                className={PRIMARY_BTN}
              >
                Request a Free Quote
              </button>
              <a
                href="tel:+15035550167"
                data-track-label="phone_call"
                className="font-body text-[15px] font-medium text-[var(--color-foreground)] underline decoration-[var(--color-primary)] decoration-1 underline-offset-[3px] transition-colors hover:text-[var(--color-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--color-primary)]"
              >
                (503) 555-0167
              </a>
            </div>

            <p className={`mt-6 max-w-[52ch] ${CAPTION}`}>
              Free site visit and written proposal. No obligation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

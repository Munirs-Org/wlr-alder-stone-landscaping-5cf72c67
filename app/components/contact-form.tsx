"use client";

import { useEffect, useState } from "react";
import { submitLeadForm } from "@/lib/analytics/lead-form";

type Status = "idle" | "pending" | "success" | "error";

const inputClasses =
  "h-12 w-full rounded-none border border-[#d8d4c8] bg-[#f7f5ef] px-3.5 text-[16px] text-[#1e2a24] placeholder:text-[#5c625b] focus-visible:border-[#5f7a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f7a5c]";

const labelClasses = "mb-1.5 block text-[13px] font-medium text-[#1e2a24]";

const linkClasses =
  "text-[15px] text-[#1e2a24] underline decoration-[#5f7a5c] underline-offset-[3px] transition-colors hover:text-[#4f6a4d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f7a5c]";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [idea, setIdea] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const item = params.get("item");
    const service = params.get("service");
    const model = params.get("model");
    const order = params.get("order");
    const subject = params.get("subject");

    const subjectLine = subject || service || item || model || order;
    if (subjectLine) {
      setIdea((current) =>
        current ? current : `I would like a quote for ${subjectLine}.`
      );
    }
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("pending");
    const outcome = await submitLeadForm(form);
    if (outcome === "success" || outcome === "spam") {
      setStatus("success");
    } else if (outcome === "error") {
      setStatus("error");
    } else {
      setStatus("idle");
    }
  }

  const pending = status === "pending";

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-heading"
      className="w-full bg-[#f7f5ef] py-[clamp(72px,10vw,140px)]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="flex items-center gap-5">
          <h2
            id="contact-form-heading"
            className="max-w-[24ch] font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1e2a24] [text-wrap:balance]"
          >
            Contact Alder &amp; Stone Landscaping Directly
          </h2>
          <span
            aria-hidden="true"
            className="hidden h-[2px] w-14 shrink-0 bg-[#5f7a5c] md:block"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 md:mt-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <figure className="m-0">
              <div className="aspect-[4/5] w-full overflow-hidden border border-[#d8d4c8] bg-[#eae7de]">
                <img
                  src="/assets/images/01-brand-photo.webp"
                  alt="A wet granite block retaining wall cap with a spirit level resting on top, fern fronds at the left edge"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "50% 50%" }}
                />
              </div>
              <figcaption className="mt-3 max-w-[40ch] text-[clamp(0.8125rem,0.9vw,0.875rem)] leading-[1.45] tracking-[0.01em] text-[#3f4a43]">
                Every wall cap is set level before the next course goes on, so
                the finished edge stays true through a wet Portland winter.
              </figcaption>
            </figure>
          </div>

          <div className="md:col-span-7">
            <div className="border border-[#d8d4c8] bg-white p-6 md:p-10">
              <p className="mb-8 max-w-[54ch] font-sans text-[clamp(1rem,1.1vw,1.0625rem)] leading-[1.6] text-[#1e2a24]">
                Send us the address, a rough idea of what you want to change,
                and whether you are thinking patio, planting, walls, irrigation,
                or ongoing care.
              </p>

              <form
                id="contact-direct-form"
                aria-label="Contact Alder & Stone Landscaping"
                data-attribute="contact"
                noValidate
                data-wlr-lead-handled
                onSubmit={handleSubmit}
                className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2"
              >
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="pointer-events-none absolute h-0 w-0 opacity-0"
                />

                <div className="md:col-span-1">
                  <label htmlFor="name" className={labelClasses}>
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className={inputClasses}
                  />
                </div>

                <div className="md:col-span-1">
                  <label htmlFor="email" className={labelClasses}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className={inputClasses}
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="address" className={labelClasses}>
                    Property address
                  </label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    className={inputClasses}
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="idea" className={labelClasses}>
                    Project idea
                  </label>
                  <textarea
                    id="idea"
                    name="idea"
                    value={idea}
                    onChange={(event) => setIdea(event.target.value)}
                    className={`${inputClasses} min-h-[160px] resize-y py-3`}
                  />
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4 md:col-span-2">
                  <button
                    type="submit"
                    disabled={pending}
                    data-track-label="contact_request_quote"
                    className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-[6px] bg-primary px-5 py-3 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-[#1e2a24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#5f7a5c] md:w-auto ${
                      pending ? "cursor-not-allowed opacity-60" : ""
                    }`}
                  >
                    {pending ? "Sending…" : "Request a Free Quote"}
                  </button>

                  <a
                    href="tel:+15035550167"
                    data-track-label="phone_call"
                    className={linkClasses}
                  >
                    (503) 555-0167
                  </a>

                  <a
                    href="mailto:hello@alderandstonelandscaping.com"
                    className={linkClasses}
                  >
                    hello@alderandstonelandscaping.com
                  </a>
                </div>

                <p className="mt-4 text-[13px] text-[#3f4a43] md:col-span-2">
                  Office: 1522 SE Hawthorne Boulevard, Suite 2B, Portland, OR
                  97214
                </p>

                <p
                  role="status"
                  aria-live="polite"
                  className="mt-3 text-[14px] text-[#1e2a24] md:col-span-2"
                >
                  {status === "success"
                    ? "Thanks, your request is in. We will follow up with next steps for your yard."
                    : null}
                </p>

                {status === "error" ? (
                  <p
                    role="alert"
                    className="mt-1 text-[14px] text-[#8a2b1f] md:col-span-2"
                  >
                    Something went wrong sending your request. Please call
                    (503) 555-0167 and we will pick it up from there.
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

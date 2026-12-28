import type { Metadata } from "next";
import ContactClosingCta from "../components/contact-closing-cta";
import ContactForm from "../components/contact-form";
import ContactHero from "../components/contact-hero";
import ContactNextSteps from "../components/contact-next-steps";
import ContactServiceAreas from "../components/contact-service-areas";

export const metadata: Metadata = {
  title: "Contact Alder & Stone Landscaping in Portland",
  description:
    "Discover contact alder & stone landscaping with Alder & Stone Landscaping. Delivering dependable quality and verified care in Portland. Call us now.",
};

export default function ContactPage() {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <ContactHero />
      <ContactForm />
      <ContactNextSteps />
      <ContactServiceAreas />
      <ContactClosingCta />
    </div>
  );
}

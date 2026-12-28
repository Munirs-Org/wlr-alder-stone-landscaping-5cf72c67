import type { Metadata } from "next";
import WlrTemplatesLocalServicesHero from "../../components/wlr-templates-local-services-hero";
import WlrTemplatesLocalServicesOfferings from "../../components/wlr-templates-local-services-offerings";
import WlrTemplatesLocalServicesDetails from "../../components/wlr-templates-local-services-details";
import WlrTemplatesLocalServicesQuestions from "../../components/wlr-templates-local-services-questions";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Local Services by Alder & Stone",
  description:
    "Discover wlr templates/local services with Alder & Stone Landscaping. Featuring verified standards and dedicated client care in Portland. Call us now.",
};

export default function LocalServicesPage() {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <WlrTemplatesLocalServicesHero />
      <WlrTemplatesLocalServicesOfferings />
      <WlrTemplatesLocalServicesDetails />
      <WlrTemplatesLocalServicesQuestions />
    </div>
  );
}
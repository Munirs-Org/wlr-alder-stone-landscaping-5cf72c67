import type { Metadata } from "next";
import WlrTemplatesServicesHero from "../../components/wlr-templates-services-hero";
import WlrTemplatesServicesCostDetails from "../../components/wlr-templates-services-cost-details";
import WlrTemplatesServicesProcessSteps from "../../components/wlr-templates-services-process-steps";
import WlrTemplatesServicesQuestionsQuote from "../../components/wlr-templates-services-questions-quote";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Services | Alder & Stone Landscaping",
  description:
    "Discover wlr templates/services by Alder. Serving clients with reliable alder stone solutions and verified quality standards in Portland. Call today.",
};

export default function WlrTemplatesServicesPage() {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <WlrTemplatesServicesHero />
      <WlrTemplatesServicesCostDetails />
      <WlrTemplatesServicesProcessSteps />
      <WlrTemplatesServicesQuestionsQuote />
    </div>
  );
}
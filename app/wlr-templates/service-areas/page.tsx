import type { Metadata } from "next";
import WlrTemplatesServiceAreasCatalog from "../../components/wlr-templates-service-areas-catalog";
import WlrTemplatesServiceAreasCta from "../../components/wlr-templates-service-areas-cta";
import WlrTemplatesServiceAreasEditorial from "../../components/wlr-templates-service-areas-editorial";
import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Service Areas | Alder & Stone Landscaping",
  description:
    "Discover wlr templates/service areas with Alder & Stone Landscaping. Featuring verified standards and dedicated client care in Portland. Call us now.",
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasCatalog />
      <WlrTemplatesServiceAreasEditorial />
      <WlrTemplatesServiceAreasCta />
    </div>
  );
}
import { ListingData } from "@/components/sections/ListingData";
import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasIndex from "../components/service-areas-index";
import ServiceAreasBeavertonBeforeAfter from "../components/service-areas-beaverton-before-after";
import ServiceAreasPropertyChanges from "../components/service-areas-property-changes";
import ServiceAreasClosingQuote from "../components/service-areas-closing-quote";

export const metadata: Metadata = {
  title: "Landscaping Service Areas | Alder & Stone Landscaping",
  description:
    "Discover landscaping service areas with Alder & Stone Landscaping. Featuring verified standards and dedicated client care in Portland. Call us now.",
};

export default function ServiceAreasPage() {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <ServiceAreasHero />
      <ListingData postTypeSlug="service-areas"><ServiceAreasIndex /></ListingData>
      <ServiceAreasBeavertonBeforeAfter />
      <ServiceAreasPropertyChanges />
      <ServiceAreasClosingQuote />
    </div>
  );
}

import { ListingData } from "@/components/sections/ListingData";
import type { Metadata } from "next";
import ServicesHero from "../components/services-hero";
import ServicesCatalog from "../components/services-catalog";
import ServicesMaterialsEditorial from "../components/services-materials-editorial";
import ServicesQuoteBand from "../components/services-quote-band";

export const metadata: Metadata = {
  title: "Outdoor Design And Landscaping Services | Alder & Stone",
  description:
    "Discover outdoor design and landscaping services with Alder & Stone Landscaping. Offering verified quality and support in Portland. Call us now.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <ServicesHero />
      <ListingData postTypeSlug="services"><ServicesCatalog /></ListingData>
      <ServicesMaterialsEditorial />
      <ServicesQuoteBand />
    </div>
  );
}

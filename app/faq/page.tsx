import type { Metadata } from "next";
import FaqHero from "../components/faq-hero";
import FaqIntro from "../components/faq-intro";
import FaqList from "../components/faq-list";
import FaqCta from "../components/faq-cta";

export const metadata: Metadata = {
  title: "Landscaping FAQ from Alder & Stone Landscaping",
  description:
    "Discover landscaping faq with Alder & Stone Landscaping. Featuring verified standards and dedicated client care in Portland. Contact us now.",
};

export default function FaqPage() {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <FaqHero />
      <FaqIntro />
      <FaqList />
      <FaqCta />
    
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"Do you charge for the quote?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. The initial site visit and written proposal are free, with no obligation. We walk the yard, talk through what you want to change, and put the scope in writing.\"}},{\"@type\":\"Question\",\"name\":\"How long does a patio or retaining wall take?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Most patios run several days to a week depending on size, base prep, and drainage. Walls depend on length and height. Your written proposal includes a timeline for each stage.\"}},{\"@type\":\"Question\",\"name\":\"Can you work with a slope?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Terraced retaining walls and graded beds are one of the most common reasons people call us. We plan how water moves across the yard before any block is set.\"}},{\"@type\":\"Question\",\"name\":\"Do you handle both design and installation?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. We plan the layout and the plant list, then build it with our own crew, so the drawing and the finished yard come from the same hands.\"}},{\"@type\":\"Question\",\"name\":\"Do you take on commercial properties?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Small commercial sites across the metro run on the same cleanup and maintenance schedules as residential yards.\"}},{\"@type\":\"Question\",\"name\":\"Which areas do you serve?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Portland, Beaverton, Lake Oswego, Tigard, and Vancouver, WA. If your address sits just outside those cities, send it over and we will tell you whether we can reach you.\"}},{\"@type\":\"Question\",\"name\":\"What does native planting actually do?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Native and drought-tolerant plants are chosen for the light, soil, and water your yard already has. Once established, they need less watering and less replacing than a lawn or a bed of annuals.\"}},{\"@type\":\"Question\",\"name\":\"How does irrigation get planned?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"We lay out irrigation so beds and turf get water where they need it, not on the fence and the sidewalk. The layout follows the planting plan and the slope of the yard.\"}},{\"@type\":\"Question\",\"name\":\"Do you offer ongoing lawn maintenance?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Seasonal yard cleanups and ongoing lawn maintenance keep a finished yard finished, so the work you paid for does not disappear under the next flush of weeds.\"}}]}" }} />
    </div>
  );
}

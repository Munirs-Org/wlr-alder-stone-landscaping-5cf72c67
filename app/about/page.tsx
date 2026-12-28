import type { Metadata } from "next";
import AboutCraftDetails from "../components/about-craft-details";
import AboutHero from "../components/about-hero";
import AboutQuoteCta from "../components/about-quote-cta";
import AboutStory from "../components/about-story";
import AboutWhereWeWork from "../components/about-where-we-work";

export const metadata: Metadata = {
  title: "About Alder & Stone Landscaping in Portland, OR",
  description:
    "Discover about alder & stone landscaping with Alder & Stone Landscaping. Delivering dependable quality and verified care in Portland. Call us now.",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--color-background,#f7f5ef)] text-[var(--color-foreground,#1e2a24)]">
      <AboutHero />
      <AboutStory />
      <AboutCraftDetails />
      <AboutWhereWeWork />
      <AboutQuoteCta />
    </div>
  );
}

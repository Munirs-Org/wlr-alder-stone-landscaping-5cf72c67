import { ListingData } from "@/components/sections/ListingData";
import type { Metadata } from "next";
import BlogHero from "../components/blog-hero";
import BlogListing from "../components/blog-listing";
import BlogFeaturedArticle from "../components/blog-featured-article";
import BlogQuoteCta from "../components/blog-quote-cta";

export const metadata: Metadata = {
  title: "Landscaping Blog by Alder & Stone Landscaping",
  description:
    "Discover landscaping blog with Alder & Stone Landscaping. Featuring verified standards and dedicated client care in Portland. Contact us now.",
};

export default function BlogPage() {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <BlogHero />
      <ListingData postTypeSlug="blog"><BlogListing /></ListingData>
      <BlogFeaturedArticle />
      <BlogQuoteCta />
    </div>
  );
}

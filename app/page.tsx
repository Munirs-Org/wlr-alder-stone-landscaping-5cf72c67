import type { Metadata } from "next";
import HomeOverview from "./components/home-overview";

export const metadata: Metadata = {
  title: "Landscaping Company In Portland | Alder & Stone",
  description:
    "Discover landscaping company in portland with Alder & Stone Landscaping. Delivering dependable quality and verified care in Portland. Call us now.",
  keywords: ["landscaping company in portland"],
  openGraph: {
    title: "Landscaping Company In Portland | Alder & Stone",
    description:
      "Discover landscaping company in portland with Alder & Stone Landscaping. Delivering dependable quality and verified care in Portland. Call us now.",
    type: "website",
  },
};

export default function HomePage() {
  return <HomeOverview />;
}

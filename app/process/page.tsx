import type { Metadata } from "next";
import ProcessClosingQuote from "../components/process-closing-quote";
import ProcessHero from "../components/process-hero";
import ProcessServicesList from "../components/process-services-list";
import ProcessSteps from "../components/process-steps";

export const metadata: Metadata = {
  title: "Landscape Design Build Process | Alder & Stone",
  description:
    "Discover landscape design build process with Alder & Stone Landscaping. Providing trusted solutions and prompt turnaround across Portland. Call today.",
};

export default function ProcessPage() {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)]">
      <ProcessHero />
      <ProcessSteps />
      <ProcessServicesList />
      <ProcessClosingQuote />
    </div>
  );
}

import { GeneratedImage_a53_home__features_1 } from "./generated-assets";
import { GeneratedImage_a53_home__features_2 } from "./generated-assets";
import { GeneratedImage_a53_home__features_2_1 } from "./generated-assets";
import { GeneratedImage_a53_home__features_3_1 } from "./generated-assets";
import { GeneratedImage_a53_home__features_3_2 } from "./generated-assets";
import { GeneratedImage_a53_home__features_3_3 } from "./generated-assets";
import { GeneratedImage_a53_home__features_5_1 } from "./generated-assets";
import { GeneratedImage_a53_home__features_7_1 } from "./generated-assets";
import { GeneratedImage_a53_home__faq_1 } from "./generated-assets";
import { GeneratedImage_a53_home__faq_2 } from "./generated-assets";
import { GeneratedImage_a53_home__cta_1 } from "./generated-assets";

/* A53: images GENERATED during the run by the image-generation capability
 * (R5) — provider, prompt, validation and moderation lineage live in the
 * AssetArtifact rows and s3_run.image_asset audits, never in this file. */

const COMPONENTS: Record<string, React.ReactNode> = {
  "a53-home__features-1": <GeneratedImage_a53_home__features_1 />,
  "a53-home__features-2": <GeneratedImage_a53_home__features_2 />,
  "a53-home__features-2-1": <GeneratedImage_a53_home__features_2_1 />,
  "a53-home__features-3-1": <GeneratedImage_a53_home__features_3_1 />,
  "a53-home__features-3-2": <GeneratedImage_a53_home__features_3_2 />,
  "a53-home__features-3-3": <GeneratedImage_a53_home__features_3_3 />,
  "a53-home__features-5-1": <GeneratedImage_a53_home__features_5_1 />,
  "a53-home__features-7-1": <GeneratedImage_a53_home__features_7_1 />,
  "a53-home__faq-1": <GeneratedImage_a53_home__faq_1 />,
  "a53-home__faq-2": <GeneratedImage_a53_home__faq_2 />,
  "a53-home__cta-1": <GeneratedImage_a53_home__cta_1 />,
};

export function GeneratedImageryBand({ slots }: { slots: readonly string[] }) {
  const placed = slots.map((s) => COMPONENTS[s]).filter(Boolean);
  if (placed.length === 0) return null;
  return (
    <section
      aria-label="Generated imagery"
      className="a53-generated-imagery-band mx-auto grid max-w-6xl grid-cols-1 gap-4 px-6 py-8 sm:grid-cols-3"
    >
      {placed}
    </section>
  );
}

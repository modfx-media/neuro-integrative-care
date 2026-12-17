import type { Metadata } from "next";
import SixDoorsGrid from "@/components/home/SixDoorsGrid";
import CMSRoute from "@/components/cms/CMSRoute";
import { withCMSMetadata } from "@/lib/cms/metadata";
import { conditionsHub } from "@/content/defaults/marketing";
import { getPageContent } from "@/lib/cms/page-content";



export const revalidate = 300;
const metadataFallback: Metadata = {
  title: "Conditions",
  description:
    "Seven sectors of investigation: autoimmune, brain brightening, concussion, environmental toxins, longevity, idiopathic cases, and chronic pain.",
  alternates: { canonical: "/conditions" },
};

export async function generateMetadata(): Promise<Metadata> {
  return withCMSMetadata("/conditions", metadataFallback);
}

export default async function ConditionsHubPage() {
  const copy = await getPageContent("/conditions", conditionsHub, "sheet");
  return (
    <CMSRoute path="/conditions">
      <SixDoorsGrid
        headingLevel="h1"
        doors={{ heading: copy.heading, body: copy.body }}
        doorsEyebrow={copy.eyebrow}
        linkLabel={copy.linkLabel || "Explore"}
        cards={copy.items.map((card) => ({
          slug: card.kicker,
          name: card.title,
          heroLine: card.body,
          cardImageAlt: card.alt || undefined,
        }))}
      />
    </CMSRoute>
  );
}

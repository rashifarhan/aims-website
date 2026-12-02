import { Section } from "@/components/ui/Section";
import type { Product } from "@/content/schema";
import type { Dictionary } from "@/i18n/dictionaries";
import type { DataAttrs } from "./englishData";
import { Overview } from "./Overview";

type Props = {
  p: Pick<Product, "overview">;
  heading: Dictionary["product"]["overview"];
  data: DataAttrs;
  ground: "paper" | "band";
};

/**
 * The overview, across the page column (Design Doc 10, T5; owner review, 2 Dec 2026): AIMS's copy with no empty side
 * column, since the datasheet and compare links moved up beside Add to quote (PurchaseExtras). A product with no
 * overview copy has no section.
 */
export function ProductDetails({ p, heading, data, ground }: Props) {
  if (p.overview.length === 0) return null;
  return (
    <Section ground={ground} labelledBy="overview">
      <h2 id="overview" className="section-title mb-8 lg:mb-10">
        {heading}
      </h2>
      <Overview blocks={p.overview} data={data} />
    </Section>
  );
}

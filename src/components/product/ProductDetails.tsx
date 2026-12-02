import { Section } from "@/components/ui/Section";
import type { Product } from "@/content/schema";
import type { Dictionary } from "@/i18n/dictionaries";
import type { DataAttrs } from "./englishData";
import { Overview } from "./Overview";
import { OverviewAside, type OverviewBuy } from "./OverviewAside";

type Props = {
  p: Pick<Product, "overview">;
  heading: Dictionary["product"]["overview"];
  data: DataAttrs;
  ground: "paper" | "band";
  buy: OverviewBuy;
};

/**
 * The overview (Design Doc 10, T5): AIMS's copy at a readable measure, and from 1024px the purchase card beside it,
 * sticky while the copy scrolls (owner review, 2 Dec 2026: no empty half). A product with no overview copy has no
 * section.
 */
export function ProductDetails({ p, heading, data, ground, buy }: Props) {
  if (p.overview.length === 0) return null;
  return (
    <Section ground={ground} labelledBy="overview">
      <h2 id="overview" className="section-title mb-8 lg:mb-10">
        {heading}
      </h2>
      <div className="pd-overview">
        <Overview blocks={p.overview} data={data} />
        <OverviewAside buy={buy} data={data} />
      </div>
    </Section>
  );
}

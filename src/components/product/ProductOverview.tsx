import { Section } from "@/components/ui/Section";
import type { Product } from "@/content/schema";
import { splitOverview } from "@/content/overview";
import type { DataAttrs } from "./englishData";
import { Overview } from "./Overview";

type Props = {
  p: Pick<Product, "overview">;
  t: { overview: string; features: string };
  data: DataAttrs;
  ground: "paper" | "band";
};

/**
 * AIMS's overview as one full-width section (owner review, 2 Dec 2026: the downloads aside left an empty column; the
 * datasheet and compare links moved up beside the purchase actions). The feature bullets lead as a two-column
 * checklist at desktop; the rest of AIMS's copy follows at a readable measure. Without overview copy there is no
 * section.
 */
export function ProductOverview({ p, t, data, ground }: Props) {
  if (!p.overview.length) return null;
  const { features, rest } = splitOverview(p.overview);
  return (
    <Section ground={ground} labelledBy="overview">
      <h2 id="overview" className="section-title mb-8 lg:mb-10">
        {t.overview}
      </h2>
      {features && (
        <div className="product-features">
          <h3 className="product-features-title">{t.features}</h3>
          <ul className="product-checklist" {...data}>
            {features.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}
      {rest.length > 0 && (
        <div className={features ? "mt-10 lg:mt-14" : undefined}>
          <Overview blocks={rest} data={data} />
        </div>
      )}
    </Section>
  );
}

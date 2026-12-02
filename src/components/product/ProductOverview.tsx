import { Section } from "@/components/ui/Section";
import type { AddToQuoteLabels } from "@/components/catalogue/AddToQuote";
import type { Product } from "@/content/schema";
import type { DataAttrs } from "./englishData";
import { Overview } from "./Overview";
import { OverviewCard } from "./OverviewCard";

type Props = {
  p: Pick<Product, "overview" | "slug" | "model" | "name">;
  t: { overview: string; aside: string };
  whatsappMessage: string;
  labels: AddToQuoteLabels & { askWhatsapp: string };
  data: DataAttrs;
  ground: "paper" | "band";
};

/**
 * AIMS's overview in two columns from 1024px (owner review, 2 Dec 2026: the full-width copy left the right half
 * empty): the copy at a readable measure on the start side, a sticky purchase card on the end side. The feature
 * bullets lead as a checklist; the rest of AIMS's copy follows. Without overview copy there is no section.
 */
export function ProductOverview({ p, t, whatsappMessage, labels, data, ground }: Props) {
  if (!p.overview.length) return null;
  return (
    <Section ground={ground} labelledBy="overview">
      <h2 id="overview" className="section-title mb-8 lg:mb-10">
        {t.overview}
      </h2>
      <div className="product-overview-grid">
        <Overview blocks={p.overview} data={data} />
        <OverviewCard
          slug={p.slug}
          model={p.model}
          name={p.name}
          label={t.aside}
          whatsappMessage={whatsappMessage}
          labels={labels}
        />
      </div>
    </Section>
  );
}

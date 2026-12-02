import { MarketLink } from "./MarketLink";
import { cardLabels } from "@/components/catalogue/cardLabels";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightGroup } from "@/components/ui/SpotlightGroup";
import { toCard } from "@/content/cards";
import type { Product } from "@/content/schema";
import { MAX_COMPARE } from "@/lib/filters";
import type { Dictionary } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";

type Props = {
  current: Pick<Product, "slug" | "family">;
  items: Product[];
  familyName: string;
  t: Dictionary;
  href: (path: string) => string;
  ground: "paper" | "band";
};

/**
 * "Similar models" (owner review, 2 Dec 2026: related products, as on a shop): the listing's own card for each of up
 * to four models from the same family (content/similar.ts), so a card here and a card in the listing never differ.
 * The link opens the compare page with this model and the closest two, which is all the page takes (MAX_COMPARE is 3;
 * the link's words say "two").
 */
export function SimilarModels({ current, items, familyName, t, href, ground }: Props) {
  if (items.length === 0) return null;
  const compare = [current.slug, ...items.slice(0, MAX_COMPARE - 1).map((o) => o.slug)];
  const compareHref = `${href("/products/compare")}?items=${compare.join(",")}&from=${encodeURIComponent(href(`/products/${current.family}`))}`;
  const labels = cardLabels(t.catalogue);
  const typeLabels = t.catalogue.types as Record<string, string>;
  return (
    <Section ground={ground} labelledBy="similar">
      <SectionHeader
        id="similar"
        title={t.product.similar}
        lead={fmt(t.product.similarLead, { family: familyName })}
        link={
          <MarketLink href={compareHref} className="home-secondary">
            {t.product.compareClosest}
          </MarketLink>
        }
      />
      <SpotlightGroup>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {items.map((o) => {
            const card = toCard(o);
            return (
              <li key={o.slug} className="flex">
                <ProductCard
                  card={card}
                  href={href(`/product/${o.slug}`)}
                  subtitle={(card.types[0] ? typeLabels[card.types[0]] : undefined) ?? familyName}
                  labels={labels}
                />
              </li>
            );
          })}
        </ul>
      </SpotlightGroup>
    </Section>
  );
}

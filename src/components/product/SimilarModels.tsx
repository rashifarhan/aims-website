import { ProductCard, type CardLabels } from "@/components/catalogue/ProductCard";
import { ArrowIcon } from "@/components/icons";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ProductCard as Card } from "@/content/cards";
import { MarketLink } from "./MarketLink";

type Props = {
  cards: Card[];
  heading: string;
  compare: { href: string; label: string };
  productHref: (slug: string) => string;
  subtitle: (c: Card) => string;
  labels: CardLabels;
  ground: "paper" | "band";
};

/**
 * "Similar models" (owner review, 2 Dec 2026, honest persuasion only): up to four models from the same family, picked
 * by src/content/similar.ts from the catalogue's own types and methods, as the listing's own card (photo, model in
 * mono, two catalogue facts, Add to quote). "Compare these" opens the compare page with this model and the first of
 * them preselected, up to the compare page's limit.
 */
export function SimilarModels({ cards, heading, compare, productHref, subtitle, labels, ground }: Props) {
  if (cards.length === 0) return null;
  return (
    <Section ground={ground} labelledBy="similar">
      <SectionHeader
        id="similar"
        title={heading}
        link={
          <MarketLink href={compare.href} className="home-text-link shrink-0">
            {compare.label}
            <ArrowIcon width="16" height="16" className="home-action-arrow rtl:-scale-x-100" />
          </MarketLink>
        }
      />
      <ul className="pc-grid similar-grid">
        {cards.map((c) => (
          <li key={c.slug}>
            <ProductCard card={c} href={productHref(c.slug)} subtitle={subtitle(c)} labels={labels} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { GridIcon } from "@/components/icons";
import type { Cutout } from "@/components/inside/showcase";
import type { FamilySlug } from "@/content/taxonomy";

export type FamilyCard = {
  slug: FamilySlug | null;
  label: string;
  /** "34 products": the count already worded for the locale. */
  count: string;
  href: string;
  /** AIMS's own cut-out of the family's lead model; null for "All products". */
  image: Cutout | null;
};

type Props = {
  heading: string;
  cards: FamilyCard[];
  /** The family in front: the filter (a URL value) or the page's own family. */
  active: string | null;
  /** On /products a card filters the list in place; on a family page each card is that family's own page. */
  onPick?: (slug: FamilySlug | null) => void;
};

/**
 * The product families as a headed row of white cards above the list (owner, 2 Dec 2026: the main categories first,
 * as cards, so they no longer look like the "Popular" chips under the search). Toggle buttons (`aria-pressed`) where
 * they filter in place, links with `aria-current` where they open a family page. One row of six from 1200px, two
 * rows of three on tablets, and one row scrolling inside itself on a phone, so the products stay near the top.
 */
export function FamilyCards({ heading, cards, active, onPick }: Props) {
  return (
    <div className="fam-cards">
      <h2 id="family-cards-title" className="fam-cards-title">
        {heading}
      </h2>
      {/* Filters are a group of toggles; links to the family pages are navigation. Both are named by the heading. */}
      {onPick ? (
        <div role="group" aria-labelledby="family-cards-title">
          <CardList cards={cards} active={active} onPick={onPick} />
        </div>
      ) : (
        <nav aria-labelledby="family-cards-title">
          <CardList cards={cards} active={active} />
        </nav>
      )}
    </div>
  );
}

function CardList({ cards, active, onPick }: Omit<Props, "heading">) {
  return (
    <ul>
      {cards.map((card) => {
        const on = card.slug === active;
        const body = (
          <>
            <span className="fam-card-img" aria-hidden="true">
              {card.image ? (
                <Image src={card.image.src} alt="" width={card.image.w} height={card.image.h} sizes="64px" />
              ) : (
                <GridIcon width="28" height="28" />
              )}
            </span>
            <span className="fam-card-copy">
              <span className="fam-card-name">{card.label}</span>
              <span className="fam-card-count">{card.count}</span>
            </span>
          </>
        );
        return (
          <li key={card.slug ?? "all"}>
            {onPick ? (
              <button type="button" className="fam-card" aria-pressed={on} onClick={() => onPick(card.slug)}>
                {body}
              </button>
            ) : (
              <Link href={card.href} className="fam-card" aria-current={on ? "page" : undefined}>
                {body}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

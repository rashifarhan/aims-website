"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, MouseEvent } from "react";
import type { FamilySlug } from "@/content/taxonomy";

export type FamilyCardItem = {
  slug: FamilySlug;
  name: string;
  count: string;
  ground: string;
  hero: { src: string; w: number; h: number };
  tileWidth: number;
  href: string;
};

type Props = {
  heading: string;
  all: { name: string; count: string; href: string };
  items: FamilyCardItem[];
  /** The family shown, or none for every product. */
  selected?: FamilySlug;
  /** "page": each card is its family's own page (family pages). "filter": the hub, where a card filters the list in
      place and its link carries the same filter in the URL. */
  mode: "page" | "filter";
  onSelect?: (family: FamilySlug | undefined) => void;
};

/** A plain click filters in place; a modified click (new tab, new window) follows the link as usual. */
const plain = (e: MouseEvent) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

/**
 * "Product families" (owner review, 2 Dec 2026): "All products", the starting state and selected by default, then
 * the five families, as one headed row of compact cards, so the families read as navigation and never as the small
 * "Popular" chips under the search. Each family card is a link on its family's ground with AIMS's own cut-out, the
 * name and a mono count: direction 3's family tile at a small size, with no giant word (home only). The current card
 * carries aria-current. On the hub a card filters the list in place (owner, 27 Nov 2026) and its href carries the
 * same `?family=` state, so a new tab, Back and a shared link agree; on a family page each card is that family's
 * page and "All products" is the hub.
 */
export function FamilyCards({ heading, all, items, selected, mode, onSelect }: Props) {
  const current = mode === "page" ? "page" : "true";
  const go = (family: FamilySlug | undefined) => (e: MouseEvent) => {
    if (mode !== "filter" || !onSelect || !plain(e)) return;
    e.preventDefault();
    onSelect(family);
  };
  return (
    <nav aria-labelledby="families-title" className="fam-cards">
      <h2 id="families-title" className="fam-cards-title">
        {heading}
      </h2>
      <ul>
        <li>
          <Link
            href={all.href}
            className="fam-card fam-card-all"
            aria-current={selected ? undefined : current}
            onClick={go(undefined)}
          >
            <span className="fam-card-swatches" aria-hidden="true">
              {items.map((f) => (
                <i key={f.slug} style={{ background: f.ground }} />
              ))}
            </span>
            <span className="fam-card-name">{all.name}</span>
            <span className="fam-card-count">{all.count}</span>
          </Link>
        </li>
        {items.map((f) => (
          <li key={f.slug}>
            <Link
              href={f.href}
              className="fam-card"
              aria-current={selected === f.slug ? current : undefined}
              onClick={go(f.slug)}
              style={{ "--g": f.ground, "--w": `${f.tileWidth}%` } as CSSProperties}
            >
              <span className="fam-card-product" aria-hidden="true">
                <Image src={f.hero.src} alt="" width={f.hero.w} height={f.hero.h} sizes="5rem" />
              </span>
              <span className="fam-card-name">{f.name}</span>
              <span className="fam-card-count">{f.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

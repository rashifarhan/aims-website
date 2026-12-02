import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import type { Cutout } from "./showcase";

export type RangeTile = {
  key: string;
  label: string;
  /** The count already worded for the locale ("10 products"). */
  count: string;
  href: string;
  image?: Cutout;
};

/** A link with a query string is not prefetched: such links loop through the locale rewrite (lib/prefetchSafe.ts). */
const noPrefetch = (href: string) => (href.includes("?") ? false : undefined);

/**
 * Product tiles (owner, 2 Dec 2026: product-led imagery wherever a page names product types or families as text): a
 * white card per type or family with AIMS's own cut-out standing in it, the name and its real count from the catalogue
 * in mono, the whole card one link. The hover layer is home's: the card lifts 2px, the product zooms 1.03 and the
 * arrow nudges. The pictures are decorative; the name and count are the link's text.
 */
export function RangeTiles({ tiles, label }: { tiles: readonly RangeTile[]; label: string }) {
  return (
    <ul className="rt" aria-label={label} data-count={tiles.length}>
      {tiles.map((tile) => (
        <li key={tile.key}>
          <Link href={tile.href} className="rt-tile" prefetch={noPrefetch(tile.href)}>
            <span className="rt-well" aria-hidden="true">
              {tile.image && (
                <Image src={tile.image.src} alt="" width={tile.image.w} height={tile.image.h} sizes="10rem" />
              )}
            </span>
            <span className="rt-foot">
              <span className="rt-copy">
                <span className="rt-name">{tile.label}</span>
                <span className="rt-count">{tile.count}</span>
              </span>
              <ArrowIcon width="18" height="18" aria-hidden="true" className="rt-arrow" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

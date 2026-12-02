import Image from "next/image";
import type { CSSProperties } from "react";
import { lineupShares } from "@/lib/lineup";
import "./solution-lineup.css";

export type LineupItem = { slug: string; src: string; w: number; h: number; alt: string; lead: boolean };

/** Widest the line-up gets beside the copy at 1024 and up (page-intro.css gives the visual column about this). */
const DESKTOP_REM = 36;

/**
 * The solution hero's products, standing on the page's cream with no panel or frame (owner review, 2 Dec 2026): the
 * hub card's product in the middle and in front, the flankers smaller and behind, all on one baseline. Each product
 * takes a flex share of the row from its own aspect ratio (lib/lineup lineupShares), so every one keeps its shape and
 * its relative height at any width, and the row scales down whole on a phone. The lead is the LCP image.
 */
export function SolutionLineup({ items }: { items: readonly LineupItem[] }) {
  const { shares, total } = lineupShares(items);
  const flankers = items.length - 1;
  return (
    <div
      className="sl"
      data-alone={flankers === 0 ? "" : undefined}
      style={{ "--sl-ratio": total, "--sl-flankers": flankers } as CSSProperties}
    >
      {items.map((item, i) => {
        const share = (shares[i] ?? 0) / total;
        return (
          <div
            key={item.slug}
            className="sl-item"
            data-lead={item.lead ? "" : undefined}
            style={{ flexGrow: shares[i] }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={item.w}
              height={item.h}
              sizes={`(min-width: 1024px) ${Math.ceil(share * DESKTOP_REM)}rem, ${Math.ceil(share * 92)}vw`}
              preload={item.lead}
            />
          </div>
        );
      })}
    </div>
  );
}

import type { CSSProperties } from "react";
import Image from "next/image";
import type { LineupPiece } from "@/content/cutouts";
import "./hero-lineup.css";

/**
 * A solution hero's small range of AIMS cut-outs standing on the page's own ground, no panel or frame (owner review,
 * 2 Dec 2026; content/cutouts.ts chooses them). The lead is the hub card's product: larger, in front and the one
 * preloaded image (CLAUDE.md §5); the flankers are smaller, a step behind and decorative. All stand on one baseline.
 */
export function HeroLineup({ pieces }: { pieces: LineupPiece[] }) {
  return (
    <div className="hero-lineup" data-count={pieces.length}>
      {pieces.map((piece) => (
        <span
          key={piece.slug}
          className={`hero-lineup-piece hero-lineup-${piece.role}`}
          style={{ "--ratio": `${piece.width} / ${piece.height}` } as CSSProperties}
        >
          <Image
            src={piece.src}
            alt={piece.alt}
            width={piece.width}
            height={piece.height}
            sizes={piece.role === "lead" ? "(min-width: 1024px) 18rem, 55vw" : "(min-width: 1024px) 13rem, 40vw"}
            preload={piece.role === "lead"}
          />
        </span>
      ))}
    </div>
  );
}

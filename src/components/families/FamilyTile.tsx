import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowIcon } from "@/components/icons";
import type { FamilySlide } from "./familySlides";
import { GiantWord } from "./GiantWord";

/**
 * A family tile (Design rules → Components): the family's ground, its word sized to the tile, the hero product in
 * front on its floor shadow, the name and the catalogue's model count, linking to the family page. `word={false}`
 * leaves the giant word out, for inner pages (owner, 1 Dec 2026: the giant word is the home page's alone).
 */
export function FamilyTile({ family, models, word = true }: { family: FamilySlide; models: string; word?: boolean }) {
  return (
    <Link
      href={family.href}
      className={word ? "fam-tile" : "fam-tile fam-tile-plain"}
      style={{ "--ground": family.ground, "--w": `${family.tileWidth}%` } as CSSProperties}
    >
      {word && <GiantWord word={family.word} em={family.wordEm} className="fam-tile-word" />}
      <span className="fam-tile-shadow" aria-hidden="true" />
      <span className="fam-tile-product">
        <Image
          src={family.hero.src}
          alt=""
          width={family.hero.w}
          height={family.hero.h}
          sizes="(min-width: 1024px) 18vw, (min-width: 768px) 30vw, 60vw"
        />
      </span>
      <span className="fam-tile-foot">
        <span>
          <span className="fam-tile-name">{family.name}</span>
          <span className="fam-tile-count">{models.replace("{count}", String(family.count))}</span>
        </span>
        <span className="flood-go" aria-hidden="true">
          <ArrowIcon width="18" height="18" className="rtl:-scale-x-100" />
        </span>
      </span>
    </Link>
  );
}

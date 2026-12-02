import Link from "next/link";
import { StagePill } from "@/components/inside/StagePill";
import { Ticket } from "@/components/inside/Ticket";
import { toCard } from "@/content/cards";
import { productCutout, productsInFamily } from "@/content/catalogue";
import { PRODUCT_TYPES, type FamilySlug } from "@/content/taxonomy";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { familyFacts } from "@/lib/familyFacts";
import { pickTileProducts } from "@/lib/tileProducts";
import { RangeTiles } from "@/components/inside/RangeTiles";
import { FAMILY_STAGES, type ProductStage } from "./stages";

/**
 * The panel after a solution page's intro: a ticket of the family's facts, every figure counted from the catalogue
 * (familyFacts; CLAUDE.md, Truth), the model shown (`stage`), and beside it the family's types and methods as product
 * tiles that open the family's list filtered (owner, 2 Dec 2026: the end side held one floating line; product-led
 * imagery). Each tile shows AIMS's own cut-out of a model it holds, a different one per tile where the range allows.
 */
export async function FamilyInside({
  family,
  stage = FAMILY_STAGES[family],
}: {
  family: FamilySlug;
  stage?: ProductStage;
}) {
  const t = await getDictionary();
  const locale = await getLocale();
  const s = t.productsStage;
  const c = t.catalogue;
  const inFamily = productsInFamily(family);
  const cards = inFamily.map(toCard);
  const facts = familyFacts(cards, PRODUCT_TYPES);
  const listing = localePath(locale, `/products/${family}`);
  const name = t.families[family].name;
  const join = (parts: string[]) => parts.join(" · ");

  const rows = [
    {
      label: s.rowShown,
      value: (
        <Link href={localePath(locale, `/product/${stage.productSlug}`)} className="ps-model" dir="ltr">
          {stage.model}
        </Link>
      ),
    },
    ...(facts.verify.length
      ? [{ label: s.rowVerifies, value: join(facts.verify.map((v) => `${c.verify[v.value]} ${v.count}`)) }]
      : []),
    ...facts.types.map((ty) => ({ label: c.types[ty.value], value: fmt(s.familyCount, { count: ty.count }) })),
    ...(facts.outdoor ? [{ label: s.rowOutdoor, value: fmt(s.familyCount, { count: facts.outdoor }) }] : []),
    { label: s.rowBrand, value: join(facts.brands.map((b) => `${c.brands[b.value]} ${b.count}`)) },
  ];

  const jumps = [
    ...facts.types.map((ty) => ({
      key: ty.value,
      label: c.types[ty.value],
      count: ty.count,
      query: `type=${ty.value}`,
      has: (card: (typeof cards)[number]) => card.types.includes(ty.value),
    })),
    ...facts.verify.slice(0, 4).map((v) => ({
      key: v.value,
      label: c.verify[v.value],
      count: v.count,
      query: `verify=${v.value}`,
      has: (card: (typeof cards)[number]) => card.verify.includes(v.value),
    })),
    ...(facts.outdoor
      ? [
          {
            key: "outdoor",
            label: s.rowOutdoor,
            count: facts.outdoor,
            query: "outdoor=1",
            has: (card: (typeof cards)[number]) => card.outdoor,
          },
        ]
      : []),
  ].slice(0, 4);
  const pictures = pickTileProducts(
    jumps,
    inFamily.map((product, i) => ({ product, card: cards[i] })),
    (jump, { card }) => !!card && jump.has(card),
    ({ product }) => !!productCutout(product),
  );
  const tiles = jumps.map((j, i) => {
    const picture = pictures[i];
    return {
      key: j.key,
      label: j.label,
      count: fmt(s.familyCount, { count: j.count }),
      href: `${listing}?${j.query}`,
      image: picture && productCutout(picture.product),
    };
  });

  return (
    <div className="ps-glass ps-fam in-paper">
      <p className="ps-head in-mono">
        <span>{fmt(s.familyCount, { count: facts.total })}</span>
      </p>
      <div className="ps-fam-grid">
        <div className="ps-fam-copy">
          <Ticket title={name} titleAs="h2" rows={rows} className="ps-ticket" />
          {tiles.length > 0 && (
            <div className="ps-range">
              <p className="ps-line">{t.families[family].summary}.</p>
              <RangeTiles tiles={tiles} label={s.jumpTo} />
            </div>
          )}
        </div>
      </div>
      <div className="ps-bottom">
        <StagePill href={listing}>{fmt(s.seeAll, { count: facts.total })}</StagePill>
      </div>
    </div>
  );
}

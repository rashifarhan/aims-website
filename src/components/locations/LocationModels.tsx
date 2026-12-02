import Link from "next/link";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { ArrowIcon } from "@/components/icons";
import { toCard } from "@/content/cards";
import { productBySlug, products } from "@/content/catalogue";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { LOCATION_MODELS } from "@/lib/locationPages";
import { withDestination, type QuoteContext } from "@/lib/quote/context";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Section } from "@/components/ui/Section";

/**
 * T7 "popular models" (Design Doc 10.1), named "models to start from" because AIMS publishes no sales ranking.
 * The catalogue's own card (Design Doc 9): verbatim spec facts, model code in mono, an outline Add that carries
 * the page's destination. No compare here: compare lives with the listing's tray.
 */
export async function LocationModels({
  id,
  preset,
  ground = "paper",
}: {
  id: string;
  preset?: Partial<QuoteContext>;
  ground?: "paper" | "band";
}) {
  const t = await getDictionary();
  const locale = await getLocale();
  const c = t.locations.common;
  const types = t.catalogue.types as Record<string, string>;
  const labels = {
    add: t.catalogue.add,
    inQuote: t.catalogue.inQuote,
    addedAnnounce: t.catalogue.addedAnnounce,
    remove: t.catalogue.remove,
    removedAnnounce: t.catalogue.removedAnnounce,
    qtyAnnounce: t.catalogue.qtyAnnounce,
    qty: t.catalogue.qty,
    decrease: t.catalogue.decrease,
    increase: t.catalogue.increase,
    compare: t.catalogue.compare,
    specsOnRequest: t.catalogue.specsOnRequest,
  };
  const cards = LOCATION_MODELS.flatMap((slug) => productBySlug(slug) ?? []).map(toCard);
  return (
    <Section ground={ground} id={id} labelledBy={`${id}-title`}>
      <SectionHeader
        id={`${id}-title`}
        kicker={t.common.kickers.range}
        title={c.modelsHeading}
        lead={c.modelsLead}
        link={
          <Link href={withDestination(localePath(locale, "/products"), preset)} className="home-text-link">
            {fmt(c.modelsAll, { count: products().length })}
            <ArrowIcon width="16" height="16" className="home-action-arrow rtl:-scale-x-100" />
          </Link>
        }
      />
      <ul className="loc-models">
        {cards.map((card) => (
          <li key={card.slug} className="flex">
            <ProductCard
              card={card}
              href={withDestination(localePath(locale, `/product/${card.slug}`), preset)}
              subtitle={(card.types[0] ? types[card.types[0]] : t.families[card.family].name) ?? ""}
              labels={labels}
              preset={preset}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}

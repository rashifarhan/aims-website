import Image from "next/image";
import { MarketLink } from "./MarketLink";
import { AddToQuote, type AddToQuoteLabels } from "@/components/catalogue/AddToQuote";
import type { Product } from "@/content/schema";
import type { DataAttrs } from "./englishData";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightGroup } from "@/components/ui/SpotlightGroup";
import { AddAllToQuote } from "./AddAllToQuote";

type Props = {
  items: Product[];
  heading: string;
  note: string;
  /** "Add all to quote" strings; the button shows when two or more accessories are listed. */
  addAll: { add: string; allOnList: string; addedAnnounce: string };
  href: (path: string) => string;
  addLabels: AddToQuoteLabels;
  data: DataAttrs;
  ground: "paper" | "band";
};

/**
 * "Often fitted with" (Design Doc 10, T5): the one card style with each product's photograph whole, each with
 * the outline Add, so the page's
 * filled green stays the product's own "Add to quote" (one main action per screen, audit T2). From 640px each is
 * the home tile: the photograph full-bleed on its plinth, the name in the tile title's face and the spotlight on a
 * fine pointer (catalogue.css, SpotlightGroup; premium pass, client decisions 6 and 7).
 */
export function FittedWith({ items, heading, note, addAll, href, addLabels, data, ground }: Props) {
  if (items.length === 0) return null;
  return (
    <Section ground={ground} labelledBy="fitted">
      <SectionHeader
        id="fitted"
        title={heading}
        lead={note}
        link={
          items.length > 1 ? (
            <div>
              <AddAllToQuote slugs={items.map((f) => f.slug)} labels={addAll} />
            </div>
          ) : undefined
        }
      />
      <SpotlightGroup>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {items.map((f) => (
            // A row on a phone (photo beside the name), a tile from 640px with the product whole above it.
            <li
              key={f.slug}
              className="ui-card ui-card-interactive spotlight-card grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-4 p-(--card-pad-tight) sm:flex sm:flex-col sm:items-stretch sm:gap-0 sm:overflow-clip sm:p-0"
            >
              <div className="ui-card-photo catalogue-plinth relative aspect-square overflow-hidden rounded-md sm:aspect-5/4 sm:rounded-none">
                {f.images[0] && (
                  <Image
                    src={f.images[0].src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 6rem"
                    className="object-contain p-2 sm:px-[14%] sm:py-[10%]"
                  />
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col sm:p-(--card-pad)">
                <MarketLink
                  href={href(`/product/${f.slug}`)}
                  {...data}
                  className="catalogue-tile-title -my-2.5 block py-2.5 text-home-card leading-snug wrap-anywhere text-ink hover:text-green-700 hover:underline rtl:text-end"
                >
                  {f.name}
                </MarketLink>
                <AddToQuote
                  slug={f.slug}
                  name={f.name}
                  labels={addLabels}
                  variant="outline"
                  className="mt-3 sm:mt-auto sm:pt-4"
                />
              </div>
            </li>
          ))}
        </ul>
      </SpotlightGroup>
    </Section>
  );
}

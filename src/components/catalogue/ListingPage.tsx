import { Suspense } from "react";
import { PageHeadCopy } from "@/components/inside/PageHead";
import { SHOWCASE } from "@/components/inside/showcase";
import { SmoothScroll } from "@/components/inside/SmoothScroll";
import { products, productsInFamily } from "@/content/catalogue";
import { toCard } from "@/content/cards";
import { FAMILIES, type FamilySlug } from "@/content/taxonomy";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { Listing, ListingView, type ListingProps } from "./Listing";
import "@/components/inside/inside.css";
import "@/components/inside/skin.css";
import "@/components/products-inside/products-inside.css";
import "./catalogue.css";

/**
 * The products hub and the family pages, direction 2 (CLAUDE.md → Design rules): a short head (crumbs, the H1, the
 * count, the search) and at once the list on the cream, the families as cards on top, then "Can't find your model?"
 * on the night green. The home page's closing giant words stay on the home page (owner feedback, 1 Dec 2026). No
 * stage and no dive here (client decision, 28 Nov 2026): a visitor who picked a category came for its products, so
 * the first screen shows them. No "Request a quote" in the head (owner, 2 Dec 2026): a quote needs at least one item,
 * and the header's Quote link with its count, the quote tray after the first add and "Can't find your model?" cover
 * every way there. The interactive list reads the URL, so it sits in <Suspense>; the fallback is the same list
 * unfiltered, which is what crawlers and no-JS visitors get.
 */
export async function ListingPage({ family }: { family?: FamilySlug }) {
  const t = await getDictionary();
  const locale = await getLocale();
  const s = t.productsStage;
  const href = (p: string) => localePath(locale, p);

  const all = products();
  const list = (family ? productsInFamily(family) : all).map(toCard);
  const familyNames = Object.fromEntries(FAMILIES.map((f) => [f.slug, t.families[f.slug].name]));
  const title = family ? t.families[family].name : t.catalogue.allTitle;
  const listingHref = href(family ? `/products/${family}` : "/products");

  const cards = [
    { slug: null, label: t.catalogue.allTitle, count: all.length, href: href("/products"), image: null },
    ...SHOWCASE.map((f) => ({
      slug: f.slug,
      label: t.families[f.slug].name,
      count: productsInFamily(f.slug).length,
      href: href(`/products/${f.slug}`),
      image: f.image,
    })),
  ].map((card) => ({ ...card, count: fmt(s.familyCount, { count: card.count }) }));

  const crumbs = [
    { href: href("/"), label: t.common.home },
    ...(family ? [{ href: href("/products"), label: t.catalogue.allTitle }] : []),
    { href: listingHref, label: title },
  ];
  const lead = family
    ? fmt(s.familyLead, { count: list.length, summary: t.families[family].summary })
    : fmt(s.hubLead, { count: list.length });

  const props: ListingProps = {
    cards: list,
    family,
    t: t.catalogue,
    familyNames,
    hrefs: {
      listing: listingHref,
      product: href("/product"),
      compare: href("/products/compare"),
      quote: href("/quote"),
      solutions: href("/solutions"),
      showroom: `${href("/about")}#showrooms`,
    },
    families: { mode: family ? "link" : "filter", heading: s.familiesTitle, cards },
    head: <PageHeadCopy crumbs={crumbs} title={title} lead={lead} />,
    title,
  };

  return (
    <main id="main" className="d2 flex-1">
      <Suspense fallback={<ListingView {...props} />}>
        <Listing {...props} />
      </Suspense>

      <SmoothScroll />
    </main>
  );
}

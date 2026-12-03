import { Suspense } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAMILY_SHOW } from "@/components/families/familyShowcase";
import { products, productsInFamily } from "@/content/catalogue";
import { toCard } from "@/content/cards";
import { FAMILIES, type FamilySlug } from "@/content/taxonomy";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { StudioGlow } from "@/components/ui/StudioGlow";
import { Listing, ListingView, type ListingProps } from "./Listing";
// The selection head's family-page link is the direction's flood link.
import "@/components/families/flood.css";
import "./catalogue.css";

/**
 * The products hub and the family pages (direction 3). Both open calm on the studio ground (owner feedback, 1 Dec 2026:
 * the home hero's flood, giant word and dark stage are the home page's alone): breadcrumb, h1 and count beside the
 * search and its "Popular" picks, then the "Product families" row (owner review, 2 Dec 2026: "All products" first, then
 * the five families; on the hub they filter in place, on each family page they link to the families), then the filters
 * and the grid, and a closing band for anything not listed. The interactive list reads the URL, so it sits in
 * <Suspense>; the fallback is the same list unfiltered, which is what crawlers and no-JS visitors get.
 */
export async function ListingPage({ family }: { family?: FamilySlug }) {
  const t = await getDictionary();
  const locale = await getLocale();
  const href = (p: string) => localePath(locale, p);

  const list = (family ? productsInFamily(family) : products()).map(toCard);
  const familyNames = Object.fromEntries(FAMILIES.map((f) => [f.slug, t.families[f.slug].name]));
  const models = (count: number) => fmt(t.catalogue.models, { count });
  const crumbs = [
    { href: href("/"), label: t.common.home },
    { href: href("/products"), label: t.catalogue.allTitle },
    ...(family ? [{ href: href(`/products/${family}`), label: familyNames[family] ?? "" }] : []),
  ];

  const props: ListingProps = {
    cards: list,
    family,
    t: t.catalogue,
    familyNames,
    hrefs: {
      listing: href(family ? `/products/${family}` : "/products"),
      product: href("/product"),
      compare: href("/products/compare"),
      quote: href("/quote"),
      solutions: href("/solutions"),
      showroom: `${href("/about")}#showrooms`,
    },
    intro: (
      <div className="lst-intro">
        <Breadcrumbs label={t.common.breadcrumb} items={crumbs} />
        <h1 className="lst-title">{family ? familyNames[family] : t.catalogue.allTitle}</h1>
        <p className="lst-lead">
          {family
            ? fmt(t.catalogue.familyLead, { count: list.length })
            : fmt(t.catalogue.allLead, { count: list.length })}
        </p>
      </div>
    ),
    families: {
      heading: t.catalogue.categories,
      all: { name: t.catalogue.allTitle, count: models(products().length), href: href("/products") },
      items: FAMILY_SHOW.map((f) => ({
        slug: f.slug,
        name: t.families[f.slug].name,
        count: models(productsInFamily(f.slug).length),
        ground: f.ground,
        hero: { src: f.hero.src, w: f.hero.w, h: f.hero.h },
        tileWidth: f.tileWidth,
        href: href(`/products/${f.slug}`),
      })),
    },
    install: {
      title: t.product.needInstall,
      body: t.product.needInstallBody,
      action: t.catalogue.installAction,
      href: href("/quote?need=install"),
    },
  };

  return (
    <main id="main" className="flex-1">
      <div id="results" className="lst">
        {/* The hero's still lights on the studio ground; no honeycomb on a listing, which carries a product grid
            (owner, 3 Dec 2026). */}
        <StudioGlow preset="hero" />
        <Suspense fallback={<ListingView {...props} />}>
          <Listing {...props} />
        </Suspense>
      </div>
    </main>
  );
}

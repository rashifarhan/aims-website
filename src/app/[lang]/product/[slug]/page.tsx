import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ConnectsDiagram } from "@/components/product/ConnectsDiagram";
import { FittedWith } from "@/components/product/FittedWith";
import { ProductDetails } from "@/components/product/ProductDetails";
import { SimilarModels } from "@/components/product/SimilarModels";
import { SpecsSection } from "@/components/product/SpecsSection";
import { connections, MIN_CONNECTS_NODES, nodeCount } from "@/components/product/connects";
import { englishData } from "@/components/product/englishData";
import { productGrounds } from "@/components/product/grounds";
import "@/components/catalogue/catalogue.css";
import "@/components/product/product.css";
import "@/components/inside/inside.css";
import "@/components/inside/skin.css";
import "@/components/product-inside/product-inside.css";
import { SmoothScroll } from "@/components/inside/SmoothScroll";
import { ProductHero } from "@/components/product-inside/ProductHero";
import { fittedWith, productBySlug, productCutout, products, uniqueName } from "@/content/catalogue";
import { similarModels } from "@/content/similar";
import type { FamilySlug } from "@/content/taxonomy";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { absoluteUrl, alternates, fitTitle } from "@/lib/seo";

/** Every live product gets a page from this template (review decision 6). */
export function generateStaticParams() {
  return products().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/product/[slug]">): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return {};
  const img = p.images[0];
  return {
    title: fitTitle(uniqueName(p)),
    description: p.summary,
    alternates: alternates(await getLocale(), `/product/${p.slug}`),
    openGraph: img ? { images: [{ url: img.src, width: img.width, height: img.height, alt: p.name }] } : undefined,
  };
}

export default async function ProductPage({ params }: PageProps<"/[lang]/product/[slug]">) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();

  const t = await getDictionary();
  const locale = await getLocale();
  const href = (path: string) => localePath(locale, path);
  const data = englishData(locale);
  const family = p.family as FamilySlug;
  const familyName = t.families[family].name;
  const image = p.images[0];
  const cutout = productCutout(p);

  const addLabels = {
    add: t.catalogue.add,
    inQuote: t.catalogue.inQuote,
    addedAnnounce: t.catalogue.addedAnnounce,
    remove: t.catalogue.remove,
    removedAnnounce: t.catalogue.removedAnnounce,
    qtyAnnounce: t.catalogue.qtyAnnounce,
    qty: t.catalogue.qty,
    decrease: t.catalogue.decrease,
    increase: t.catalogue.increase,
  };

  const whatsappMessage = fmt(t.product.whatsappText, { name: `${p.name} (${absoluteUrl(`/product/${p.slug}`)})` });

  const links = connections(p);
  const hasConnects = nodeCount(links) >= MIN_CONNECTS_NODES;
  const fitted = fittedWith(p);
  const similar = similarModels(p, products());
  const grounds = productGrounds({ connects: hasConnects, fitted: fitted.length > 0, similar: similar.length > 0 });

  // AIMS's own photograph: its transparent cut-out where there is one, else the studio shot (the importer gives every product one; none shows no photo).
  const photo = cutout
    ? { src: cutout.src, w: cutout.w, h: cutout.h, alt: image?.alt ?? p.name }
    : image && { src: image.src, w: image.width, h: image.height, alt: image.alt };
  const crumbs = [
    { href: href("/"), label: t.common.home },
    { href: href(`/products/${family}`), label: familyName },
    { href: href(`/product/${p.slug}`), label: p.model },
  ];

  return (
    // pb-20 below 1024px keeps the last section clear of the sticky purchase bar (audit T3). `d2` puts the shared
    // sections below the first screen on direction 2's grounds (inside/skin.css).
    <main id="main" className="d2 flex-1 pb-20 lg:pb-0">
      <ProductHero
        p={p}
        name={uniqueName(p)}
        photo={photo}
        familyName={familyName}
        familyHref={href(`/products/${family}`)}
        crumbs={crumbs}
        compareHref={href(`/products/${p.family}?cmp=${p.slug}`)}
        installHref={href("/quote?need=install")}
        warrantyHref={href("/support#warranty")}
        addLabels={addLabels}
        t={t}
        data={data}
      />

      <ConnectsDiagram
        model={p.model}
        connections={links}
        connLabels={t.catalogue.conn}
        labels={{ ...t.product.connects, lead: fmt(t.product.connects.lead, { model: p.model }) }}
        data={data}
      />

      <FittedWith
        items={fitted}
        heading={t.product.fittedWith}
        note={t.product.fittedWithNote}
        addAll={{
          add: t.product.fittedAddAll,
          allOnList: t.product.fittedAllOnList,
          addedAnnounce: t.product.fittedAddedAnnounce,
        }}
        href={href}
        addLabels={addLabels}
        data={data}
        ground={grounds.fitted}
      />

      {/* Beside "Often fitted with", before the reading sections: both are where a buyer adds another model. */}
      <SimilarModels current={p} items={similar} familyName={familyName} t={t} href={href} ground={grounds.similar} />

      <SpecsSection
        p={p}
        heading={t.product.specs}
        hints={t.product.specHints}
        empty={{
          body: t.product.noSpecs,
          ask: t.product.askSpecs,
          message: fmt(t.product.whatsappText, { name: p.name }),
        }}
        data={data}
        ground={grounds.specs}
      />

      <ProductDetails
        p={p}
        heading={t.product.overview}
        data={data}
        ground={grounds.details}
        buy={{
          slug: p.slug,
          model: p.model,
          name: p.name,
          whatsappMessage,
          label: fmt(t.product.overviewAside, { model: p.model }),
          labels: { ...addLabels, askWhatsapp: t.product.askWhatsapp },
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          sku: p.model,
          mpn: p.model,
          brand: { "@type": "Brand", name: p.brand === "alpha" ? "Alpha" : "ZKTeco" },
          category: t.families[family].name,
          description: p.summary,
          url: absoluteUrl(`/product/${p.slug}`),
          ...(image ? { image: absoluteUrl(image.src) } : {}),
        }}
      />
      <SmoothScroll />
    </main>
  );
}

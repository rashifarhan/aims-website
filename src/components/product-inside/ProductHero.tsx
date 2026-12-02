import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { AddToQuoteLabels } from "@/components/catalogue/AddToQuote";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { KeySpecs } from "@/components/product/KeySpecs";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { PurchaseExtras } from "@/components/product/PurchaseExtras";
import type { DataAttrs } from "@/components/product/englishData";
import { keyFacts } from "@/content/facts";
import type { Product } from "@/content/schema";
import type { Dictionary } from "@/i18n/dictionaries";
import { fmt } from "@/i18n/format";
import { absoluteUrl } from "@/lib/seo";
import { ZKTECO_AUTHORIZATION_CONFIRMED } from "@/lib/site";

/** Key facts beside the photograph: the spec rows that tell models in this family apart (content/facts.ts). */
const FACTS = 6;

type Props = {
  p: Product;
  name: string;
  /** AIMS's own photograph: its transparent cut-out where there is one, else the studio shot. */
  photo?: { src: string; w: number; h: number; alt: string };
  familyName: string;
  familyHref: string;
  crumbs: Crumb[];
  compareHref: string;
  installHref: string;
  warrantyHref: string;
  addLabels: AddToQuoteLabels;
  t: Dictionary;
  data: DataAttrs;
};

/**
 * A product page's first screen (Design Doc 10, T5; owner feedback, 1 Dec 2026: calm, light, professional): the
 * crumbs, then AIMS's photograph large and whole on a plain light surface beside the brand · family line, the H1,
 * the published key facts (verbatim, CLAUDE.md Truth), Add to quote and Ask on WhatsApp, all on the first
 * screen at 1440×900, with the datasheet, compare and trust line beneath the buttons (PurchaseExtras). Phones stack the photograph above the facts. The copy rises once on load, then stands.
 */
export function ProductHero(props: Props) {
  const { p, name, photo, familyName, familyHref, crumbs, compareHref, installHref, warrantyHref } = props;
  const { addLabels, t, data } = props;
  const hasSpecs = p.specs.some((g) => g.rows.length > 0);
  return (
    <section className="pd in-paper" aria-labelledby="product-title" data-enter>
      <Breadcrumbs items={crumbs} label={t.common.breadcrumb} />
      <div className="pd-grid">
        {photo && (
          <div
            className="pd-photo"
            // Never shown past the photograph's own pixels (taste photo-upscale).
            style={{ "--native-w": `${photo.w}px`, "--native-h": `${photo.h}px` } as CSSProperties}
          >
            <div className="pd-photo-in">
              {/* The LCP element: the only preloaded image on the page; the surface's fixed size keeps CLS at 0. */}
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 40rem, calc(100vw - 3rem)"
                preload
              />
            </div>
          </div>
        )}
        <div className="pd-info">
          <p className="pd-brand">
            <span dir="ltr">{p.brand === "alpha" ? "Alpha" : "ZKTeco"}</span> ·{" "}
            <Link href={familyHref}>{familyName}</Link>
          </p>
          <h1 id="product-title">
            <span {...data}>{name}</span>
          </h1>
          <p className="pd-lead" {...data}>
            {p.summary}
          </p>
          <KeySpecs tiles={keyFacts(p, FACTS)} heading={t.product.keySpecs} data={data} />
          <ProductPurchase
            slug={p.slug}
            name={p.name}
            whatsappMessage={fmt(t.product.whatsappText, { name: `${p.name} (${absoluteUrl(`/product/${p.slug}`)})` })}
            labels={{ ...addLabels, askWhatsapp: t.product.askWhatsapp }}
          />
          <PurchaseExtras
            specsHref={hasSpecs ? "#specs" : undefined}
            datasheetUrl={p.datasheetUrl}
            compareHref={compareHref}
            installHref={installHref}
            warrantyHref={warrantyHref}
            authorized={ZKTECO_AUTHORIZATION_CONFIRMED}
            warranty={p.brand === "zkteco"}
            labels={{
              fullSpecs: t.productsStage.fullSpecs,
              datasheet: t.product.datasheetLink,
              compare: t.product.compareSimilar,
              authorized: t.common.partnerConfirmed,
              warranty: t.product.trustWarranty,
              installed: t.product.trustInstalled,
              needInstall: t.product.needInstall,
            }}
          />
        </div>
      </div>
    </section>
  );
}

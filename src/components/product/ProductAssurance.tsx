import Link from "next/link";
import { DocumentIcon, ShieldIcon, ToolIcon } from "@/components/icons";
import type { Product } from "@/content/schema";
import { ZKTECO_AUTHORIZATION_CONFIRMED } from "@/lib/site";
import { MarketLink } from "./MarketLink";

type Props = {
  p: Pick<Product, "brand" | "datasheetUrl">;
  hrefs: { compare: string; warranty: string; install: string };
  t: {
    fullSpecs: string;
    datasheet: string;
    datasheetNote: string;
    compareSimilar: string;
    trustLabel: string;
    partner: string;
    warrantyLine: string;
    installLine: string;
    needInstall: string;
    linksLabel: string;
  };
};

/**
 * Under the purchase actions (owner review, 2 Dec 2026). First one quiet row of text links (the full specs, the
 * datasheet, compare), so the hero keeps its two actions and the links stay tertiary; then the facts that make the
 * purchase safe, each one AIMS already states elsewhere on the site: the ZKTeco authorization (only behind its
 * claims flag, Design Doc 3.1), ZKTeco's one-year limited warranty (ZKTeco products only, linked to the policy) and
 * AIMS's installation across the UAE, with the way to an installation quote. No stock, prices, ratings or urgency.
 */
export function ProductAssurance({ p, hrefs, t }: Props) {
  const trust = [
    ZKTECO_AUTHORIZATION_CONFIRMED && { key: "partner", Icon: ShieldIcon, body: <span>{t.partner}</span> },
    p.brand === "zkteco" && {
      key: "warranty",
      Icon: DocumentIcon,
      body: (
        <Link href={hrefs.warranty} className="ui-link inline-flex min-h-11 items-center">
          {t.warrantyLine}
        </Link>
      ),
    },
    {
      key: "install",
      Icon: ToolIcon,
      body: (
        <span>
          {t.installLine} ·{" "}
          <Link href={hrefs.install} className="ui-link inline-flex min-h-11 items-center">
            {t.needInstall}
          </Link>
        </span>
      ),
    },
  ].filter((x) => x !== false);

  return (
    <>
      <ul aria-label={t.linksLabel} className="product-links">
        <li>
          <a href="#specs" className="ui-link inline-flex min-h-11 items-center">
            {t.fullSpecs}
          </a>
        </li>
        {p.datasheetUrl && (
          <li>
            <a
              href={p.datasheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-link inline-flex min-h-11 items-center gap-1.5"
            >
              {t.datasheet}
              <span className="text-sm font-normal text-ink-600">{t.datasheetNote}</span>
            </a>
          </li>
        )}
        <li>
          <MarketLink href={hrefs.compare} className="ui-link inline-flex min-h-11 items-center">
            {t.compareSimilar}
          </MarketLink>
        </li>
      </ul>
      <ul aria-label={t.trustLabel} className="product-trust">
        {trust.map((item) => (
          <li key={item.key}>
            <item.Icon width="18" height="18" className="product-trust-mark" />
            {item.body}
          </li>
        ))}
      </ul>
    </>
  );
}

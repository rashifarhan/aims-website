import Link from "next/link";
import { DocumentIcon, ShieldIcon, ToolIcon } from "@/components/icons";
import { MarketLink } from "./MarketLink";

type Props = {
  /** Where the jump to the spec table goes; absent when AIMS publishes no spec table. */
  specsHref?: string;
  datasheetUrl?: string | null;
  compareHref: string;
  installHref: string;
  warrantyHref: string;
  /** Design Doc 3.1: only once AIMS's authorization is confirmed (site.ts). */
  authorized: boolean;
  /** The warranty is ZKTeco's; a model of another brand is not covered by the sentence. */
  warranty: boolean;
  labels: {
    fullSpecs: string;
    datasheet: string;
    compare: string;
    authorized: string;
    warranty: string;
    installed: string;
    needInstall: string;
  };
};

/**
 * Under the hero's two buttons (owner review, 2 Dec 2026): one quiet row of tertiary links (specifications,
 * datasheet, compare), then what AIMS already says about itself, in small text: the authorization, the one-year
 * ZKTeco warranty and installation across the UAE. No new claims, no banner (CLAUDE.md §1). The links look like the
 * "See the full specifications" link that was here before; the first screen keeps its two actions.
 */
export function PurchaseExtras({
  specsHref,
  datasheetUrl,
  compareHref,
  installHref,
  warrantyHref,
  authorized,
  warranty,
  labels,
}: Props) {
  return (
    <div className="pd-extras">
      <ul className="pd-links">
        {specsHref && (
          <li>
            <Link href={specsHref}>{labels.fullSpecs}</Link>
          </li>
        )}
        {datasheetUrl && (
          <li>
            <a href={datasheetUrl} target="_blank" rel="noopener noreferrer">
              {labels.datasheet}
            </a>
          </li>
        )}
        <li>
          <MarketLink href={compareHref}>{labels.compare}</MarketLink>
        </li>
      </ul>
      <ul className="pd-trust">
        {authorized && (
          <li>
            <ShieldIcon width={18} height={18} />
            {labels.authorized}
          </li>
        )}
        {warranty && (
          <li>
            <DocumentIcon width={18} height={18} />
            <Link href={warrantyHref}>{labels.warranty}</Link>
          </li>
        )}
        <li>
          <ToolIcon width={18} height={18} />
          <span>
            {labels.installed} <Link href={installHref}>{labels.needInstall}</Link>
          </span>
        </li>
      </ul>
    </div>
  );
}

import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { SoftwareScreen } from "@/components/home-inside/SoftwareScreen";
import type { SectionCopy } from "./types";
import "@/components/home-inside/home-inside.css";

type Item = { slug: string; kind: string; purpose: string };

/**
 * T3 row 6: software that fits, as home's software spotlight (owner, 2 Dec 2026): the heading and the way to every
 * package at the start, the packages on a terminal's screen at the end (home-inside/SoftwareScreen). A built software
 * page opens from its row (Plan 12 #29–31); the others open AIMS's current page, marked ↗ (CLAUDE.md §6). On the
 * cream since round 4: the process is the page's one dark band.
 */
export async function SolutionSoftware({
  idPrefix,
  copy,
  items,
}: {
  idPrefix: string;
  copy: SectionCopy;
  items: readonly Item[];
}) {
  const t = await getDictionary();
  const locale = await getLocale();
  const titleId = `${idPrefix}-software-title`;
  return (
    <section className="in-paper in-section in-fit hs" aria-labelledby={titleId}>
      <div className="hs-grid">
        <div data-reveal>
          <p className="in-eyebrow">{t.nav.software}</p>
          <h2 id={titleId} className="in-h2">
            {copy.heading}
          </h2>
          <p className="in-lead">{copy.lead}</p>
          <p className="hs-action">
            <Link href={localePath(locale, "/software")} className="in-link">
              {t.home.software.centre}
            </Link>
          </p>
        </div>
        <SoftwareScreen rows={items.map(({ slug, kind, purpose }) => ({ slug, purpose, runs: kind }))} />
      </div>
    </section>
  );
}

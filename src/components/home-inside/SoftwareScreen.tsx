import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { softwareBySlug, softwareList } from "@/content/catalogue";
import { isBuiltSoftware, RETIRED_SOFTWARE } from "@/lib/software";
import { ExternalLink } from "@/components/home/ExternalLink";

export type ScreenRow = { slug: string; purpose: string; runs: string };

/**
 * Home's software spotlight (direction 2): packages listed on a terminal's screen, each row opening its software page;
 * a package without a built page opens AIMS's current one, marked ↗ (CLAUDE.md §6). Names come from the catalogue,
 * purposes from AIMS's own copy; the count is the software centre's. Reused on the software hub and the software
 * block of each solution page (owner, 2 Dec 2026). The row lights on hover and focus, as on home.
 */
export async function SoftwareScreen({
  rows,
  reveal = true,
  nameAs: Name = "h3",
}: {
  rows: readonly ScreenRow[];
  /** Rises as it enters (ScrollReveals); a hero's picture stands still (owner, 2 Dec 2026: no hero animation). */
  reveal?: boolean;
  /** In a hero, before any h2, the names are not headings, so the outline stays h1 → h2 → h3. */
  nameAs?: "h3" | "span";
}) {
  const t = await getDictionary();
  const locale = await getLocale();
  // The software centre's own count: the retired ZKAccess 3.5 is left out there, so it is left out here too.
  const centreCount = softwareList().filter((s) => !RETIRED_SOFTWARE.includes(s.slug)).length;
  const items = rows.flatMap((row) => {
    const item = softwareBySlug(row.slug);
    return item ? [{ ...row, name: item.name, source: item.sourceUrl }] : [];
  });
  return (
    <div className="hs-bezel" data-reveal={reveal ? "" : undefined}>
      <div className="hs-screen">
        <p className="hs-bar in-mono" aria-hidden="true">
          <span>{t.home.inside.softwareBar}</span>
          <span>{fmt(t.home.inside.softwareShown, { shown: items.length, count: centreCount })}</span>
        </p>
        <ol className="hs-list">
          {items.map((row, index) => {
            const body = (
              <>
                <span className="hs-index in-mono" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="hs-name">
                  <Name className="hs-title">
                    <bdi dir="ltr">{row.name}</bdi>
                  </Name>
                  <span>{row.purpose}</span>
                </span>
                <span className="hs-runs in-mono">{row.runs}</span>
              </>
            );
            return (
              <li key={row.slug}>
                {isBuiltSoftware(row.slug) ? (
                  <Link href={localePath(locale, `/software/${row.slug}`)} className="hs-row">
                    {body}
                  </Link>
                ) : (
                  <ExternalLink href={row.source} label={t.common.externalSite} className="hs-row">
                    {body}
                  </ExternalLink>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

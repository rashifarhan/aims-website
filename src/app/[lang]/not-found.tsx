import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { headerSearchEntries } from "@/content/headerSearchEntries";
import { POPULAR_SEARCHES, searchPath } from "@/lib/nav";
import { ArrowIcon } from "@/components/icons";
import { HeaderSearch } from "@/components/shell/HeaderSearch";
import { DoorDenied } from "@/components/signature/DoorDenied";
import "@/components/motion/entrance.css";

// A unique title instead of the homepage default (audit T10; CLAUDE.md §6).
export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.notFound.title };
}

// Model codes carry digits; plain-word searches ("EM lock") stay in the text face (CLAUDE.md §2: codes in Plex Mono).
const isModelCode = (term: string) => /\d/.test(term);

/**
 * The localized 404 inside the site shell (audit T10): it says what happened, offers the model-code
 * search it mentions, one main action, and the door that stays shut (UNLOCK reversed, Design Doc 8.2).
 */
export default async function NotFound() {
  const t = await getDictionary();
  const locale = await getLocale();
  const href = (path: string) => localePath(locale, path);
  return (
    <main id="main" className="w-full flex-1">
      {/* The shared page intro (round 4, 2 Dec 2026: one hero pattern on every page), without crumbs: a missing
          page has no place in the trail and no BreadcrumbList. */}
      <section className="page-hero page-hero-split aims-hero" aria-labelledby="hero-title" data-enter>
        <div className="wrap">
          <div className="page-hero-grid">
            <div className="page-hero-copy">
              <h1 id="hero-title" className="aims-headline-mask">
                <span className="aims-headline">{t.notFound.title}</span>
              </h1>
              <p className="page-hero-lead hero-enter">{t.notFound.body}</p>
              <div className="page-hero-actions hero-enter">
                <Link href={href("/products")} className="home-button">
                  {t.notFound.cta}
                  <ArrowIcon width="18" height="18" className="home-action-arrow rtl:-scale-x-100" />
                </Link>
                <Link href={href("/")} className="home-secondary">
                  {t.common.home}
                </Link>
              </div>
              <div className="nf-search hero-enter">
                <label htmlFor="notfound-search" className="block text-sm font-semibold text-ink">
                  {t.notFound.searchLabel}
                </label>
                <HeaderSearch
                  entries={headerSearchEntries(t, locale)}
                  labels={t.search}
                  id="notfound-search"
                  labelledOutside
                  action={href("/products")}
                  placeholder={t.nav.search}
                  submitLabel={t.nav.searchSubmit}
                  className="mt-2 max-w-md"
                />
                <h2 className="mt-8 text-sm font-semibold text-ink">{t.notFound.popular}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((term) => (
                    <li key={term}>
                      <Link href={href(searchPath(term))} className={`ui-chip ${isModelCode(term) ? "font-mono" : ""}`}>
                        <bdi dir="ltr">{term}</bdi>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="page-hero-media page-hero-door hero-enter-media">
              <DoorDenied
                labels={{
                  alt: t.notFound.doorAlt,
                  denied: t.notFound.denied,
                  reader: t.home.door.reader,
                  lock: t.home.door.lock,
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

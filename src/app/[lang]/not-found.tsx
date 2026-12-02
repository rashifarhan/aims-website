import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { headerSearchEntries } from "@/content/headerSearchEntries";
import { POPULAR_SEARCHES, searchPath } from "@/lib/nav";
import { PageIntro } from "@/components/page-intro/PageIntro";
import "@/components/inside/skin.css";
import { HeaderSearch } from "@/components/shell/HeaderSearch";
import { DoorDenied } from "@/components/signature/DoorDenied";

// A unique title instead of the homepage default (audit T10; CLAUDE.md §6).
export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.notFound.title };
}

// Model codes carry digits; plain-word searches ("EM lock") stay in the text face (CLAUDE.md §2: codes in Plex Mono).
const isModelCode = (term: string) => /\d/.test(term);

/**
 * The localized 404 inside the site shell (audit T10): it says what happened, offers the model-code search it
 * mentions, and the door that stays shut (UNLOCK reversed, Design Doc 8.2). Round 4 (owner, 2 Dec 2026): on the shared
 * page intro with the one action pair, like every other first screen.
 */
export default async function NotFound() {
  const t = await getDictionary();
  const locale = await getLocale();
  const href = (path: string) => localePath(locale, path);
  return (
    <main id="main" className="d2 w-full flex-1">
      <PageIntro
        id="hero-title"
        title={t.notFound.title}
        lead={t.notFound.body}
        primary={{ href: href("/products"), label: t.notFound.cta }}
        secondary={{ href: href("/contact"), label: t.nav.contact }}
        visual={
          <DoorDenied
            labels={{
              alt: t.notFound.doorAlt,
              denied: t.notFound.denied,
              reader: t.home.door.reader,
              lock: t.home.door.lock,
            }}
          />
        }
      >
        <div className="pi-more">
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
      </PageIntro>
    </main>
  );
}

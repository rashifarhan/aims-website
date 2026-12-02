import Image from "next/image";
import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { productsInFamily } from "@/content/catalogue";
import type { FamilySlug } from "@/content/taxonomy";
import { ArrowIcon } from "@/components/icons";
import { familyPath, solutionPath, type SolutionSlug } from "@/lib/nav";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Section } from "@/components/ui/Section";

/**
 * "Plan around your space" (owner, 2 Dec 2026): each kind of place as a white card with a photograph of that kind of
 * space, what it needs, and the AIMS solutions and product families that serve it, with the catalogue's real counts.
 * The photographs are licensed stand-ins credited in the footer line (README → Decisions), never AIMS's premises or
 * customers. The photo links to the place's first solution, so the card has the site's photo zoom on hover.
 */
const PLACES = [
  {
    photo: "office-lobby-speed-gates",
    w: 1280,
    h: 960,
    solutions: ["time-attendance", "access-control"],
    families: ["time-attendance", "access-control"],
  },
  {
    photo: "office-building-glass-entrance",
    w: 1280,
    h: 960,
    solutions: ["entrance-parking", "access-control"],
    families: ["entrance-control", "door-hardware"],
  },
  {
    photo: "hotel-corridor",
    w: 1280,
    h: 960,
    solutions: ["door-locks"],
    families: ["door-locks", "door-hardware"],
  },
  {
    photo: "cafe-counter-espresso",
    w: 1200,
    h: 800,
    solutions: ["time-attendance", "access-control"],
    families: ["time-attendance", "door-hardware"],
  },
] as const satisfies readonly {
  photo: string;
  w: number;
  h: number;
  solutions: readonly SolutionSlug[];
  families: readonly FamilySlug[];
}[];

export async function SolutionPlaces() {
  const t = await getDictionary();
  const locale = await getLocale();
  const c = t.solutionsHub.industries;
  const arrow = <ArrowIcon width="16" height="16" className="rtl:-scale-x-100" />;
  return (
    <Section labelledBy="industries-title" className="solution-places">
      <SectionHeader id="industries-title" kicker={t.common.kickers.places} title={c.title} lead={c.lead} />
      <ul className="sp-grid">
        {PLACES.map((place, i) => {
          const item = c.items[i];
          if (!item) return null;
          return (
            <li key={place.photo} className="sp-card ui-card ui-card-interactive">
              <div className="sp-photo ui-card-photo">
                <Image
                  src={`/images/stand-ins/${place.photo}.webp`}
                  alt={c.alts[i] ?? ""}
                  width={place.w}
                  height={place.h}
                  sizes="(min-width: 1280px) 20rem, (min-width: 640px) 45vw, 90vw"
                  data-source="stand-in"
                />
              </div>
              <div className="sp-body">
                <h3>{item.name}</h3>
                <p className="sp-needs">{item.needs}</p>
                <p className="sp-label">{t.nav.solutions}</p>
                <ul className="sp-links">
                  {place.solutions.map((slug) => (
                    <li key={slug}>
                      <Link href={localePath(locale, solutionPath(slug))} className="sp-link">
                        <span>{t.solutions[slug].name}</span>
                        {arrow}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="sp-label sp-label-next">{t.nav.products}</p>
                <ul className="sp-links">
                  {place.families.map((slug) => (
                    <li key={slug}>
                      <Link href={localePath(locale, familyPath(slug))} className="sp-link">
                        <span>{t.families[slug].name}</span>
                        <span className="sp-count">
                          <bdi>{t.home.stage.models.replace("{count}", String(productsInFamily(slug).length))}</bdi>
                        </span>
                        {arrow}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

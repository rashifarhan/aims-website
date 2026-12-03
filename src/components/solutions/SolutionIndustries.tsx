import Image from "next/image";
import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { familyPath, solutionPath, type SolutionSlug } from "@/lib/nav";
import { productsInFamily } from "@/content/catalogue";
import type { FamilySlug } from "@/content/taxonomy";
import { ArrowIcon } from "@/components/icons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Section } from "@/components/ui/Section";

/**
 * "Plan around your space" (owner, 2 Dec 2026): each of the four places is a white card with a photograph of that
 * kind of space, its one line of needs, and the AIMS solutions and product family that serve it, as links, the family
 * with its real count from the catalogue. The photographs are the licensed stand-ins home's places already use, plus a
 * restaurant from Wikimedia Commons, all credited in the footer line and never presented as AIMS's premises or
 * customers (README → Decisions). The photo opens as it scrolls in, as home's place screens do (ScrollReveals,
 * `data-open`), and zooms on hover; the card lifts while one of its links is pointed at.
 */
const PLACES: readonly {
  src: string;
  alt: "office" | "entrance" | "hotel" | "restaurant";
  solutions: readonly SolutionSlug[];
  family: FamilySlug;
}[] = [
  {
    src: "office-lobby-speed-gates",
    alt: "office",
    solutions: ["time-attendance", "access-control"],
    family: "time-attendance",
  },
  {
    src: "office-building-glass-entrance",
    alt: "entrance",
    solutions: ["entrance-parking", "access-control"],
    family: "entrance-control",
  },
  { src: "hotel-corridor", alt: "hotel", solutions: ["door-locks", "access-control"], family: "door-locks" },
  {
    src: "restaurant-seating",
    alt: "restaurant",
    solutions: ["time-attendance", "access-control"],
    family: "time-attendance",
  },
];

export async function SolutionIndustries() {
  const t = await getDictionary();
  const locale = await getLocale();
  const { industries, kickers, productCount } = t.solutionsHub;
  const altText = (key: (typeof PLACES)[number]["alt"]) =>
    key === "restaurant" ? industries.restaurantAlt : t.home.gate[key].alt;
  return (
    <Section ground="band" labelledBy="industries-title" className="solution-industries">
      <SectionHeader id="industries-title" kicker={kickers.places} title={industries.title} lead={industries.lead} />
      <ul className="place-cards">
        {industries.items.map((item, i) => {
          const place = PLACES[i];
          if (!place) return null;
          return (
            <li key={item.name} className="place-card">
              <span className="place-photo" data-open>
                <Image
                  src={`/images/stand-ins/${place.src}.webp`}
                  alt={altText(place.alt)}
                  fill
                  sizes="(min-width: 1200px) 22rem, (min-width: 640px) 45vw, 92vw"
                  data-source="stand-in"
                />
              </span>
              <div className="place-body">
                <h3>{item.name}</h3>
                <p className="place-needs">{item.needs}</p>
                <p className="place-serves in-mono">{industries.serves}</p>
                <ul className="place-links">
                  {place.solutions.map((slug) => (
                    <li key={slug}>
                      <Link href={localePath(locale, solutionPath(slug))} className="place-link">
                        <span>{t.solutions[slug].name}</span>
                        <ArrowIcon width="16" height="16" aria-hidden="true" className="place-arrow" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="place-serves place-serves-products in-mono">{industries.products}</p>
                <ul className="place-links">
                  <li>
                    <Link href={localePath(locale, familyPath(place.family))} className="place-link">
                      <span>{t.families[place.family].name}</span>
                      <span className="place-count">
                        {fmt(productCount, { count: productsInFamily(place.family).length })}
                      </span>
                      <ArrowIcon width="16" height="16" aria-hidden="true" className="place-arrow" />
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

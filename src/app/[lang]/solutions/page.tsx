import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { ClosePanel } from "@/components/ui/ClosePanel";
import { MomentTrigger } from "@/components/ui/MomentTrigger";
import { SmoothScroll } from "@/components/inside/SmoothScroll";
import { ScrollReveals } from "@/components/inside/ScrollReveals";
import { PageIntro } from "@/components/page-intro/PageIntro";
import { SolutionLineup, type LineupItem } from "@/components/solution/SolutionLineup";
import { InsideFigures } from "@/components/home-inside/InsideFigures";
import { productBySlug, productCutout } from "@/content/catalogue";
import { splitModel } from "@/lib/modelCode";
import { Section } from "@/components/ui/Section";
import { SpotlightGroup } from "@/components/ui/SpotlightGroup";
import { SOLUTION_CARDS } from "@/content/solutions";
import { SolutionCard } from "@/components/solutions/SolutionCard";
import { SolutionSite } from "@/components/solutions/SolutionSite";
import { SolutionIndustries } from "@/components/solutions/SolutionIndustries";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import "@/components/solutions/solutions.css";
import "@/components/inside/inside.css";
import "@/components/inside/skin.css";
import "@/components/home-inside/home-inside.css";

/** The hero's line-up: one product per need, the access control terminal in front (SOLUTION_CARDS' pictures, with
 * the MARS-B1200 standing in for the barrier pair, whose two cabinets crowd a row). */
const HERO_LINEUP = [
  { slug: "f18", lead: false },
  { slug: "zkteco-speedface-v5l-qr", lead: true },
  { slug: "zkteco-mars-b1200-double-swing-barrier-gate", lead: false },
  { slug: "zkteco-tl800-wi-fi-smart-digital-lock", lead: false },
] as const;

function heroLineup(): LineupItem[] {
  return HERO_LINEUP.flatMap(({ slug, lead }) => {
    const product = productBySlug(slug);
    const cut = product && productCutout(product);
    // Only the lead is named; the others are decorative, as on the solution pages.
    return product && cut ? [{ slug, ...cut, alt: lead ? splitModel(product.model).code : "", lead }] : [];
  });
}

export async function generateMetadata(): Promise<Metadata> {
  const { solutionsHub } = await getDictionary();
  return {
    title: solutionsHub.metaTitle,
    description: solutionsHub.metaDescription,
    alternates: alternates(await getLocale(), "/solutions"),
  };
}

/**
 * Design Doc 10.1 T2; Master Plan 12: four needs, the site plan, the places, reviews and questions, then the closing
 * band. Round 4 (owner, 2 Dec 2026: inner pages get home's depth): a hero of its own (the intro pair under the lead,
 * one product per need standing on the cream at the end side, no animation beyond the copy's entrance), home's kicker
 * on every section, the places as photo cards, AIMS's published reviews on the page's one night band, and the FAQ in
 * two columns. The one dealt moment is the site plan, "One site, four systems" (SolutionSite; Design Doc 8 SIGNAL),
 * after the cards: they answer "what", the plan "where on my site". Blocks rise as they enter, as on home.
 */
export default async function SolutionsHub() {
  const t = await getDictionary();
  const locale = await getLocale();
  const cta = t.solutionsHub.cta;
  return (
    <main id="main" className="d2">
      <PageIntro
        id="solutions-title"
        crumbs={[
          { href: localePath(locale, "/"), label: t.common.home },
          { href: localePath(locale, "/solutions"), label: t.nav.solutions },
        ]}
        title={t.solutionsHub.title}
        lead={t.solutionsHub.lead}
        primary={{ href: localePath(locale, "/quote?need=install"), label: cta.action }}
        secondary={{ href: localePath(locale, "/contact"), label: cta.secondary }}
        visual={<SolutionLineup items={heroLineup()} />}
      />
      {/* Each card's h2 names its need; the grid itself needs no heading. */}
      <Section ground="band" id="needs" className="solution-grid-section">
        <SpotlightGroup className="solution-grid">
          {SOLUTION_CARDS.map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </SpotlightGroup>
      </Section>
      {/* The dealt moment sits after the cards: they answer "what", the plan "where on my site". */}
      <SolutionSite />
      <SolutionIndustries />
      <InsideFigures
        id="reviews"
        eyebrow={t.solutionsHub.kickers.reviews}
        heading={t.home.proof.reviews}
        figures={false}
        ground="night"
        fit
      />
      <SolutionFaq />
      <ClosePanel
        id="sh-cta-title"
        heading={cta.heading}
        body={cta.body}
        action={{ href: localePath(locale, "/quote?need=install"), label: cta.action }}
        secondary={{ href: localePath(locale, "/contact"), label: cta.secondary }}
      />
      <MomentTrigger />
      <SmoothScroll />
      <ScrollReveals />
    </main>
  );
}

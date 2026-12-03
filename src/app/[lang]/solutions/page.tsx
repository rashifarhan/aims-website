import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { ClosePanel } from "@/components/ui/ClosePanel";
import { MomentTrigger } from "@/components/ui/MomentTrigger";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SpotlightGroup } from "@/components/ui/SpotlightGroup";
import { SOLUTION_CARDS } from "@/content/solutions";
import { SolutionCard } from "@/components/solutions/SolutionCard";
import { SolutionSite } from "@/components/solutions/SolutionSite";
import { SolutionPlaces } from "@/components/solutions/SolutionPlaces";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { StepsBand } from "@/components/ui/StepsBand";
import { ReviewsSection } from "@/components/ui/ReviewsSection";
import "@/components/solutions/solutions.css";

export async function generateMetadata(): Promise<Metadata> {
  const { solutionsHub } = await getDictionary();
  return {
    title: solutionsHub.metaTitle,
    description: solutionsHub.metaDescription,
    alternates: alternates(await getLocale(), "/solutions"),
  };
}

/**
 * Design Doc 10.1 T2; Master Plan 12: four needs, places and FAQs on the studio ground, then the closing band. The hero
 * is copy only (owner, 3 Dec 2026). The one dealt moment is the site plan, "One site, four systems" (SolutionSite;
 * Design Doc 8 SIGNAL), after the cards: they answer "what", the plan "where on my site". The home page's journey is
 * the one dark band mid-page and its reviews follow (owner, 2 Dec 2026: ground rhythm, reviews).
 */
export default async function SolutionsHub() {
  const t = await getDictionary();
  const locale = await getLocale();
  const cta = t.solutionsHub.cta;
  const j = t.home.journey;
  return (
    <main id="main">
      <PageHero
        crumbs={[
          { href: localePath(locale, "/"), label: t.common.home },
          { href: localePath(locale, "/solutions"), label: t.nav.solutions },
        ]}
        title={t.solutionsHub.title}
        lead={t.solutionsHub.lead}
        // The site's one intro pair under the lead, the closing band's own actions (owner review, 2 Dec 2026).
        primary={{ href: localePath(locale, "/quote?need=install"), label: cta.action }}
        secondary={{ href: localePath(locale, "/contact"), label: cta.secondary }}
      />
      {/* Each card's h2 names its need; the grid itself needs no heading. */}
      <Section ground="band" className="solution-grid-section">
        <SpotlightGroup className="solution-grid">
          {SOLUTION_CARDS.map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </SpotlightGroup>
      </Section>
      {/* The dealt moment sits after the cards: they answer "what", the plan "where on my site". */}
      <SolutionSite />
      <SolutionPlaces />
      <StepsBand
        id="journey"
        titleId="sh-journey-title"
        kicker={t.common.kickers.process}
        title={j.heading}
        lead={j.lead}
        link={{ href: localePath(locale, "/services"), label: j.services }}
        steps={[
          { title: j.tell.title, body: j.tell.body },
          { title: j.quote.title, body: `${j.quote.attendance} ${j.quote.doors}` },
          { title: j.supply.title, body: j.supply.body },
          { title: j.install.title, body: j.install.body },
          { title: j.support.title, body: j.support.body },
        ]}
        reveal
      />
      <ReviewsSection id="sh-reviews-title" />
      <SolutionFaq />
      <ClosePanel
        id="sh-cta-title"
        heading={cta.heading}
        body={cta.body}
        action={{ href: localePath(locale, "/quote?need=install"), label: cta.action }}
        secondary={{ href: localePath(locale, "/contact"), label: cta.secondary }}
      />
      <MomentTrigger />
    </main>
  );
}

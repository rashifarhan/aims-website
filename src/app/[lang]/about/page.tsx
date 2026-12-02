import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { ZKTECO_AUTHORIZATION_CONFIRMED } from "@/lib/site";
import { AboutStory } from "@/components/company/AboutStory";
import { ClosePanel } from "@/components/ui/ClosePanel";
import { PageHero } from "@/components/ui/PageHero";
import { ReachGlobe } from "@/components/reach/ReachGlobe";
import { HomeVisit } from "@/components/home/HomeVisit";
import { CompanyFigures } from "@/components/ui/CompanyFigures";
import { FamilyRange } from "@/components/ui/FamilyRange";
import "@/components/company/company.css";

export async function generateMetadata(): Promise<Metadata> {
  const { about: c } = await getDictionary();
  return { title: c.metaTitle, description: c.metaDescription, alternates: alternates(await getLocale(), "/about") };
}

/**
 * About & showrooms (Master Plan 12 #7; Design Doc 10.1 T10: story, fact sheet, showrooms, partner
 * status, testimonials). Owner, 2 Dec 2026 (inner pages get the home page's depth): the story, the five families as
 * the home page's tiles, the four company figures counted once, then the reach globe with AIMS's published reviews
 * (owner, 28 Nov 2026) as the one dark band, and the home page's visit block. The one dealt moment is the globe.
 * No team names or photos: AIMS has not supplied them.
 */
export default async function About() {
  const t = await getDictionary();
  const locale = await getLocale();
  const c = t.about;
  const href = (p: string) => localePath(locale, p);
  return (
    <main id="main" className="co-about w-full flex-1">
      <PageHero
        variant="split"
        crumbs={[
          { href: href("/"), label: t.common.home },
          { href: href("/about"), label: c.crumb },
        ]}
        eyebrow={ZKTECO_AUTHORIZATION_CONFIRMED ? t.common.partnerConfirmed : t.common.partner}
        title={c.title}
        lead={c.lead}
        primary={{ href: `${href("/about")}#showrooms`, label: c.primary }}
        secondary={{ href: href("/quote"), label: c.secondary }}
        set="company"
      />
      <AboutStory />
      <FamilyRange id="about-range-title" />
      <CompanyFigures id="about-figures-title" />
      {/* Reach and the published reviews on one globe (owner, 28 Nov 2026). */}
      <ReachGlobe titleId="about-reach-title" />
      <HomeVisit id="showrooms" titleId="showrooms-title" kicker={t.common.kickers.visit} reveal detailed />
      <ClosePanel
        id="about-close-title"
        heading={c.closeHeading}
        body={c.closeBody}
        action={{ href: href("/quote"), label: c.closeAction }}
        secondary={{ href: href("/contact"), label: c.closeSecondary }}
      />
    </main>
  );
}

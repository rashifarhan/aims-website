import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { alternates } from "@/lib/seo";
import { products } from "@/content/catalogue";
import { FAMILIES } from "@/content/taxonomy";
import { COMPANY_NAME, CONTACT, ZKTECO_AUTHORIZATION_CONFIRMED } from "@/lib/site";
import { AboutStory } from "@/components/company/AboutStory";
import { ClosePanel } from "@/components/ui/ClosePanel";
import { PageIntro } from "@/components/page-intro/PageIntro";
import { ReachMap } from "@/components/home/ReachMap";
import { ReachBand } from "@/components/ui/ReachBand";
import { InsideFigures } from "@/components/home-inside/InsideFigures";
import { InsideVisit } from "@/components/home-inside/InsideVisit";
import { ScrollReveals } from "@/components/inside/ScrollReveals";
import "@/components/inside/skin.css";
import "@/components/signature/reach.css";
import "@/components/company/company.css";
import "@/components/home-inside/home-inside.css";

export async function generateMetadata(): Promise<Metadata> {
  const { about: c } = await getDictionary();
  return { title: c.metaTitle, description: c.metaDescription, alternates: alternates(await getLocale(), "/about") };
}

/**
 * About & showrooms (Master Plan 12 #7; Design Doc 10.1 T10: story, fact sheet, showrooms, partner status,
 * testimonials). Round 4 (owner, 2 Dec 2026), from home: the fact sheet on the hero's ticket, the products the story
 * names as family tiles, the four company figures counted once with the published reviews (InsideFigures), the reach
 * map on the page's one dark band (SIGNAL, the dealt moment) and home's visit block. No team names or photos: AIMS
 * has not supplied them.
 */
export default async function About() {
  const t = await getDictionary();
  const locale = await getLocale();
  const c = t.about;
  const href = (p: string) => localePath(locale, p);
  return (
    <main id="main" className="d2 w-full flex-1">
      <PageIntro
        id="hero-title"
        crumbs={[
          { href: href("/"), label: t.common.home },
          { href: href("/about"), label: c.crumb },
        ]}
        title={c.title}
        lead={c.lead}
        primary={{ href: `${href("/about")}#showrooms`, label: c.primary }}
        secondary={{ href: href("/quote"), label: c.secondary }}
        fact={ZKTECO_AUTHORIZATION_CONFIRMED ? t.common.partnerConfirmed : t.common.partner}
        ticket={{
          // The fact sheet reads site.ts and the catalogue; the partner line stands under the actions.
          title: c.factsHeading,
          rows: [
            { label: c.facts.company, value: <span dir="ltr">{COMPANY_NAME}</span> },
            { label: c.facts.offices, value: c.facts.officesValue },
            {
              label: c.facts.catalogue,
              value: fmt(c.facts.catalogueValue, { count: products().length, families: FAMILIES.length }),
            },
            { label: c.facts.email, value: <span dir="ltr">{CONTACT.email}</span> },
          ],
        }}
      />
      <AboutStory />
      <InsideFigures id="about-figures" fit />
      <ReachBand
        titleId="contact-reach-title"
        kicker={c.reachKicker}
        heading={t.contactPage.reachTitle}
        lead={t.contactPage.reachLead}
        map={<ReachMap labels={t.home.reach} />}
      />
      <InsideVisit id="showrooms" fit />
      <ClosePanel
        id="about-close-title"
        heading={c.closeHeading}
        body={c.closeBody}
        action={{ href: href("/quote"), label: c.closeAction }}
        secondary={{ href: href("/contact"), label: c.closeSecondary }}
      />
      <ScrollReveals />
    </main>
  );
}

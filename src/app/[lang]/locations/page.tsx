import type { Metadata } from "next";
import { LocationMarkets } from "@/components/locations/LocationMarkets";
import { InsideVisit } from "@/components/home-inside/InsideVisit";
import { ScrollReveals } from "@/components/inside/ScrollReveals";
import { SmoothScroll } from "@/components/inside/SmoothScroll";
import "@/components/inside/inside.css";
import "@/components/home-inside/home-inside.css";
import { ReachMap } from "@/components/home/ReachMap";
import { ReachBand } from "@/components/ui/ReachBand";
import { ClosePanel } from "@/components/ui/ClosePanel";
import { PageIntro } from "@/components/page-intro/PageIntro";
import "@/components/inside/skin.css";
import { SolutionQuestions } from "@/components/solution/SolutionQuestions";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { alternates } from "@/lib/seo";
import { LOCATIONS } from "@/lib/site";
import "@/components/signature/reach.css";
import "@/components/locations/locations.css";

export async function generateMetadata(): Promise<Metadata> {
  const { locations } = await getDictionary();
  return {
    title: locations.hub.metaTitle,
    description: locations.hub.metaDescription,
    alternates: alternates(await getLocale(), "/locations"),
  };
}

/**
 * T2 Locations hub (Master Plan 12 #6; Design Doc 10.1 T2): where to visit in the UAE, then the markets AIMS
 * supplies from Dubai, each a page or a preset export quote ("no orphan markets"). Its one dealt moment is
 * SIGNAL, the routes from Dubai to every market drawing once. Round 4 (owner, 2 Dec 2026): the UAE places are home's
 * visit block (the visitor pass beside the three branches), and the questions take the two-column FAQ.
 */
export default async function LocationsHub() {
  const t = await getDictionary();
  const locale = await getLocale();
  const c = t.locations.hub;
  const href = (p: string) => localePath(locale, p);
  return (
    <main id="main" className="d2">
      <PageIntro
        id="hero-title"
        crumbs={[
          { href: href("/"), label: t.common.home },
          { href: href("/locations"), label: t.nav.locations },
        ]}
        title={c.title}
        lead={c.lead}
        primary={{ href: "#delivery", label: c.primary }}
        secondary={{ href: "#uae", label: c.secondary }}
        ticket={{
          title: t.wordStage.locationsTicket,
          rows: LOCATIONS.map((l) => ({
            label: t.locations.common.names[l.id],
            value: (
              <span lang="en" dir="ltr">
                {l.address}
              </span>
            ),
          })),
        }}
      />
      <InsideVisit id="uae" eyebrow={t.locations.common.kickers.visit} showAll={false} fit />
      <ReachBand
        id="delivery"
        titleId="delivery-title"
        kicker={t.locations.common.kickers.delivery}
        heading={c.deliveryHeading}
        lead={c.deliveryLead}
        map={<ReachMap labels={t.home.reach} />}
      >
        <LocationMarkets />
      </ReachBand>
      <SolutionQuestions idPrefix="lh" copy={c.faq} />
      <ClosePanel
        id="lh-cta-title"
        heading={c.cta.heading}
        body={c.cta.body}
        action={{ href: href("/quote?need=export"), label: c.cta.action }}
        secondary={{ href: href("/contact"), label: c.cta.secondary }}
      />
      <SmoothScroll />
      <ScrollReveals />
    </main>
  );
}

import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { ClosePanel } from "@/components/ui/ClosePanel";
import { PageIntro } from "@/components/page-intro/PageIntro";
import "@/components/inside/skin.css";
import { ServicesCover } from "@/components/company/ServicesCover";
import { ServicesList } from "@/components/company/ServicesList";
import { InsideFigures } from "@/components/home-inside/InsideFigures";
import { JourneyBand } from "@/components/home-inside/JourneyBand";
import { journeySteps } from "@/components/home-inside/journeySteps";
import { ScrollReveals } from "@/components/inside/ScrollReveals";
import "@/components/solution/solution.css";
import "@/components/company/company.css";
import "@/components/home-inside/home-inside.css";

export async function generateMetadata(): Promise<Metadata> {
  const { services: c } = await getDictionary();
  return { title: c.metaTitle, description: c.metaDescription, alternates: alternates(await getLocale(), "/services") };
}

/**
 * Services (Master Plan 12 #5, T3: supply, design, install, support; process with owners; coverage;
 * warranty; primary action an installation quote). Copy is limited to what AIMS publishes: no lead
 * times, SLAs or hours. Round 4 (owner, 2 Dec 2026), from home: the facts ticket in the hero, home's job ticket as
 * the dark mid-page band and the one dealt moment (pinned, JourneyBand), the four company figures counted once with
 * the published reviews (InsideFigures), and the coverage beside the reach map.
 */
export default async function Services() {
  const t = await getDictionary();
  const locale = await getLocale();
  const c = t.services;
  const href = (p: string) => localePath(locale, p);
  const k = c.ticket;
  const i = t.home.inside;
  return (
    <main id="main" className="d2 w-full flex-1">
      <PageIntro
        id="hero-title"
        crumbs={[
          { href: href("/"), label: t.common.home },
          { href: href("/services"), label: c.crumb },
        ]}
        title={c.title}
        lead={c.lead}
        primary={{ href: href("/quote?need=install"), label: c.primary }}
        secondary={{ href: `${href("/support")}#warranty`, label: c.secondary }}
        ticket={{
          // Only what the page's own copy states (services.items, services.cover).
          title: k.title,
          rows: [
            { label: k.services, value: k.servicesValue },
            { label: k.installs, value: k.installsValue },
            { label: k.offices, value: k.officesValue },
            { label: k.export, value: k.exportValue },
            { label: k.warranty, value: k.warrantyValue },
          ],
        }}
      />
      <ServicesList />
      <JourneyBand
        id="services-process"
        eyebrow={t.common.kickers.process}
        heading={c.process.heading}
        lead={c.process.lead}
        ownerLabel={c.process.owner}
        ticket={{ title: i.ticket, place: i.ticketPlace, done: i.done, now: i.now }}
        steps={journeySteps(t, locale)}
      />
      <InsideFigures id="services-figures" eyebrow={c.kickers.figures} fit />
      <ServicesCover />
      <ClosePanel
        id="services-close-title"
        heading={c.closeHeading}
        body={c.closeBody}
        action={{ href: href("/quote?need=install"), label: c.closeAction }}
        secondary={{ href: href("/contact"), label: c.closeSecondary }}
      />
      <ScrollReveals />
    </main>
  );
}

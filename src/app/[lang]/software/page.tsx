import type { Metadata } from "next";
import { fmt } from "@/i18n/format";
import { Suspense } from "react";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { isBuiltSoftware, RETIRED_SOFTWARE } from "@/lib/software";
import { softwareList } from "@/content/catalogue";
import { SoftwareEnquiryButton } from "@/components/software/SoftwareEnquiryButton";
import { SoftwareCard } from "@/components/software/SoftwareCard";
import { ClosePanel } from "@/components/ui/ClosePanel";
import { SmoothScroll } from "@/components/inside/SmoothScroll";
import { ScrollReveals } from "@/components/inside/ScrollReveals";
import { PageIntro } from "@/components/page-intro/PageIntro";
import { SoftwareScreen } from "@/components/home-inside/SoftwareScreen";
import { JourneyBand } from "@/components/home-inside/JourneyBand";
import { FaqSection } from "@/components/ui/FaqSection";
import "@/components/home-inside/home-inside.css";
import { Section } from "@/components/ui/Section";
import { SoftwareFilter, SoftwareFilterView, type SoftwareFilterItem } from "@/components/software/SoftwareFilter";
import "@/components/catalogue/catalogue.css";
import "@/components/software/software.css";
import "@/components/inside/inside.css";
import "@/components/inside/skin.css";

export async function generateMetadata(): Promise<Metadata> {
  const { softwareCentre: c } = await getDictionary();
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: alternates(await getLocale(), "/software"),
  };
}

/** Built platforms first, in the order the navigation lists them (src/lib/nav.ts), then the rest. */
const ORDER = ["biotime-9-5", "biotimecloud", "zkbio-cvsecurity", "zkbio-cvaccess"];
const rank = (slug: string) => (ORDER.includes(slug) ? ORDER.indexOf(slug) : ORDER.length);

/**
 * T6 Software Download Centre (Master Plan 12 #4, 14; Design Doc 10.1): the intro pair, type filters in the URL, one
 * card per AIMS software page, how software is supplied, questions and a closing band. No file is published yet, so
 * the action is an installation quote, never a download (CLAUDE.md §1). Round 4 (owner, 2 Dec 2026): the hero's end
 * side is home's software spotlight (the four platforms AIMS leads with on a terminal's screen, standing still), the
 * supply steps are home's job ticket on the page's one night band and its dealt moment (pinned), and the questions
 * take the two-column FAQ.
 */
export default async function SoftwareCentre() {
  const t = await getDictionary();
  const c = t.softwareCentre;
  const locale = await getLocale();
  const href = (path: string) => localePath(locale, path);
  const items: SoftwareFilterItem[] = [...softwareList().filter((s) => !RETIRED_SOFTWARE.includes(s.slug))]
    .sort((a, b) => rank(a.slug) - rank(b.slug))
    .map((software) => ({
      slug: software.slug,
      types: software.types,
      card: (
        <SoftwareCard
          software={software}
          href={isBuiltSoftware(software.slug) ? href(`/software/${software.slug}`) : null}
          enquiry={
            !isBuiltSoftware(software.slug) && (
              <SoftwareEnquiryButton
                compact
                slug={software.slug}
                label={fmt(c.askPlatform, { name: software.name })}
                quoteHref={href("/quote")}
              />
            )
          }
          labels={{
            types: c.types,
            purpose: c.purpose[software.slug as keyof typeof c.purpose] ?? "",
            open: c.open.replace("{name}", software.name),
            external: t.common.externalSite,
          }}
        />
      ),
    }));
  const filter = {
    items,
    basePath: href("/software"),
    labels: { label: c.filterLabel, all: c.all, types: c.types, count: c.count, countOne: c.countOne },
  };
  const h = t.home.software;
  const spotlight = [
    { slug: "biotime-9-5", purpose: h.purposeAttendance, runs: h.runsAttendance },
    { slug: "biotimecloud", purpose: h.purposeCloud, runs: h.runsCloud },
    { slug: "zkbio-cvsecurity", purpose: h.purposeCvsecurity, runs: h.runsBrowser },
    { slug: "zkbio-cvaccess", purpose: h.purposeCvaccess, runs: h.runsBrowser },
  ];
  const owners = t.services.process.steps;
  const setup = t.softwarePage.setup;
  const i = t.home.inside;
  return (
    <main id="main" className="d2">
      <PageIntro
        id="software-title"
        crumbs={[
          { href: href("/"), label: t.common.home },
          { href: href("/software"), label: t.softwarePage.software },
        ]}
        title={c.title}
        // The count is the list's own (the retired ZKAccess 3.5 is left out), never a number in the copy.
        lead={fmt(c.lead, { count: items.length })}
        // The hub's own ask (Help me choose software), the same quote link as SoftwareEnquiryButton.
        primary={{ href: `${href("/quote")}?software=guidance`, label: c.primary }}
        secondary={{ href: href("/contact"), label: c.secondary }}
        visual={<SoftwareScreen rows={spotlight} reveal={false} nameAs="span" />}
      />
      <Section ground="band" labelledBy="sw-centre-list" className="sw-centre">
        {/* Names the region and keeps headings in order (h1, h2, card h3s), without a second visible title. */}
        <h2 id="sw-centre-list" className="sr-only">
          {c.listHeading}
        </h2>
        <Suspense fallback={<SoftwareFilterView {...filter} active={null} />}>
          <SoftwareFilter {...filter} />
        </Suspense>
      </Section>
      <JourneyBand
        id="sw-supply"
        eyebrow={c.kickers.setup}
        heading={setup.heading}
        lead={c.setupLead}
        ownerLabel={t.services.process.owner}
        ticket={{ title: i.ticket, place: i.ticketPlace, done: i.done, now: i.now }}
        steps={setup.steps.map((step, k) => ({
          title: step.title,
          body: step.body,
          // The first step is the buyer's, the others AIMS's, as each step's own wording says.
          who: (k === 0 ? owners[0] : owners[1]).owner,
          points: [],
        }))}
      />
      <FaqSection id="sw-centre-faq" title={c.faqHeading} items={setup.faq} />
      <ClosePanel
        id="sw-centre-close"
        heading={c.close.heading}
        body={c.close.body}
        action={<SoftwareEnquiryButton slug="guidance" label={c.primary} quoteHref={href("/quote")} />}
      />
      <SmoothScroll />
      <ScrollReveals />
    </main>
  );
}

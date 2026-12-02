import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { PageIntro } from "@/components/page-intro/PageIntro";
import "@/components/inside/skin.css";
import { ContactRouter } from "@/components/contact/ContactRouter";
import { ReachMap } from "@/components/home/ReachMap";
import { ReachBand } from "@/components/ui/ReachBand";
import { ClosePanel } from "@/components/ui/ClosePanel";
import { InsideVisit } from "@/components/home-inside/InsideVisit";
import { ScrollReveals } from "@/components/inside/ScrollReveals";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { alternates } from "@/lib/seo";
import { CONTACT, LOCATIONS } from "@/lib/site";
import "@/components/signature/reach.css";
import "@/components/home-inside/home-inside.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return {
    title: t.contactPage.metaTitle,
    description: t.contactPage.metaDescription,
    alternates: alternates(await getLocale(), "/contact"),
  };
}

/**
 * T9 Contact (Design Doc 10.1; Master Plan ch. 12 row 8, replaces /enquiry). Its one dealt moment is the reach band
 * after the router: the SIGNAL routes draw once (taste motion.md). Round 4 (owner, 2 Dec 2026), from home: the
 * branches are home's visit block, and the page ends on the shared close.
 */
export default async function ContactPage() {
  const t = await getDictionary();
  const locale = await getLocale();
  const href = (p: string) => localePath(locale, p);
  return (
    <main id="main" className="d2 w-full flex-1">
      <PageIntro
        id="hero-title"
        crumbs={[
          { href: href("/"), label: t.common.home },
          { href: href("/contact"), label: t.nav.contact },
        ]}
        title={t.contactPage.title}
        lead={t.contactPage.lead}
        compact
        ticket={{
          title: t.wordStage.contactTicket,
          rows: LOCATIONS.map((l) => ({
            label: t.contactPage.locations[l.id],
            value: (
              <a href={`tel:${CONTACT.lines[l.line].tel}`} dir="ltr" className="pi-tel">
                {CONTACT.lines[l.line].display}
              </a>
            ),
          })),
        }}
      />
      {/* Section: the shared rhythm and the same content edges as the header and footer (taste House rule 4). */}
      <Section className="co-contact">
        <ContactRouter
          t={t.contactPage}
          hrefs={{ products: href("/products"), quote: href("/quote") }}
          showroom={{ address: CONTACT.showroomAddress, map: CONTACT.showroomMap }}
        />
      </Section>
      <ReachBand
        titleId="contact-reach-title"
        kicker={t.contactPage.reachKicker}
        heading={t.contactPage.reachTitle}
        lead={t.contactPage.reachLead}
        map={<ReachMap labels={t.home.reach} />}
      />
      <InsideVisit id="branches" eyebrow={t.contactPage.visitKicker} fit />
      <ClosePanel
        id="contact-close-title"
        heading={t.contactPage.closeHeading}
        body={t.contactPage.salesNext}
        action={{ href: href("/quote"), label: t.contactPage.closeAction }}
        secondary={{ href: href("/products"), label: t.contactPage.salesCta }}
      />
      <ScrollReveals />
    </main>
  );
}

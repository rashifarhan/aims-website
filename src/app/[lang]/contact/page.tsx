import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { ContactRouter } from "@/components/contact/ContactRouter";
import { ReachGlobe } from "@/components/reach/ReachGlobe";
import { HomeVisit } from "@/components/home/HomeVisit";
import { ClosePanel } from "@/components/ui/ClosePanel";
import { cutoutRow } from "@/content/cutouts";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { alternates } from "@/lib/seo";
import { CONTACT, whatsappUrl } from "@/lib/site";
import { ContactLink } from "@/components/contact/ContactLink";
import { ArrowIcon } from "@/components/icons";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return {
    title: t.contactPage.metaTitle,
    description: t.contactPage.metaDescription,
    alternates: alternates(await getLocale(), "/contact"),
  };
}

/**
 * T9 Contact (Design Doc 10.1; Master Plan ch. 12 row 8, replaces /enquiry). Owner, 2 Dec 2026: a split hero with
 * AIMS's cut-outs on the ground and WhatsApp and the showroom line as its pair, the router, the reach globe with the
 * published reviews as the one dark band (its one dealt moment), the home page's visit block with every office's
 * address, then the closing band.
 */
export default async function ContactPage() {
  const t = await getDictionary();
  const locale = await getLocale();
  const href = (p: string) => localePath(locale, p);
  return (
    <main id="main" className="w-full flex-1">
      <PageHero
        variant="split"
        crumbs={[
          { href: href("/"), label: t.common.home },
          { href: href("/contact"), label: t.nav.contact },
        ]}
        title={t.contactPage.title}
        lead={t.contactPage.lead}
        primary={
          <ContactLink kind="whatsapp" href={whatsappUrl(t.contactRail.message)} className="home-button">
            {t.support.whatsapp}
            <ArrowIcon width="18" height="18" className="home-action-arrow rtl:-scale-x-100" />
          </ContactLink>
        }
        secondary={
          <ContactLink kind="phone" href={`tel:${CONTACT.lines.showroom.tel}`} className="home-secondary">
            {t.common.faqHelp.callLabel}
          </ContactLink>
        }
        lineup={cutoutRow(["kr600", "speedface-v5l-p", "zkteco-lh6500-door-lock"], "speedface-v5l-p")}
      />
      {/* Section: the shared rhythm and the same content edges as the header and footer (taste House rule 4). */}
      <Section className="co-contact">
        <ContactRouter
          t={t.contactPage}
          hrefs={{ products: href("/products"), quote: href("/quote") }}
          showroom={{ address: CONTACT.showroomAddress, map: CONTACT.showroomMap }}
        />
      </Section>
      <ReachGlobe titleId="contact-reach-title" />
      <HomeVisit id="visit" titleId="visit-title" kicker={t.common.kickers.visit} reveal detailed />
      <ClosePanel
        id="contact-close-title"
        heading={t.home.closing.heading}
        body={t.home.closing.body}
        action={{ href: href("/quote"), label: t.home.closing.action }}
        secondary={{ href: href("/products"), label: t.home.closing.secondary }}
      />
    </main>
  );
}

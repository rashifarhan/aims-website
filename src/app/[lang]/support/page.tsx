import type { Metadata } from "next";
import { ArrowIcon } from "@/components/icons";
import { ContactLink } from "@/components/contact/ContactLink";
import { ClosePanel } from "@/components/ui/ClosePanel";
import { SUPPORT_SECTIONS, SupportSections } from "@/components/company/SupportSections";
import { PageHero } from "@/components/ui/PageHero";
import { SupportTicket } from "@/components/company/SupportTicket";
import { OnThisPage } from "@/components/editorial/OnThisPage";
import { MomentTrigger } from "@/components/ui/MomentTrigger";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { whatsappUrl } from "@/lib/site";
import "@/components/editorial/editorial.css";
import "@/components/signature/verify-moment.css";
import "@/components/company/company.css";

export async function generateMetadata(): Promise<Metadata> {
  const { support: c } = await getDictionary();
  return { title: c.metaTitle, description: c.metaDescription, alternates: alternates(await getLocale(), "/support") };
}

/**
 * Support & warranty (Master Plan 12 #10, T10; Design Doc 10.1): /zkteco-warranty-policy and /faq 301
 * here (#warranty, #faq). The intro's pair is WhatsApp, AIMS's published channel, and the contact page; AIMS names
 * no support phone line, so none is chosen for it (CLAUDE.md open questions). Its dealt moment is the support
 * route in the process section (SupportRoute): the two published channels draw into AIMS's support team. The hero's
 * end side is a facts ticket of the warranty's terms (SupportTicket).
 */
export default async function Support() {
  const t = await getDictionary();
  const locale = await getLocale();
  const c = t.support;
  const href = (p: string) => localePath(locale, p);
  const headings = { warranty: c.warrantyHeading, process: c.processHeading, faq: c.faqHeading };
  return (
    <main id="main" className="w-full flex-1">
      <PageHero
        variant="split"
        crumbs={[
          { href: href("/"), label: t.common.home },
          { href: href("/support"), label: c.crumb },
        ]}
        title={c.title}
        lead={c.lead}
        primary={
          <ContactLink kind="whatsapp" href={whatsappUrl()} className="home-button">
            {c.whatsapp}
            <ArrowIcon width="18" height="18" className="home-action-arrow rtl:-scale-x-100" />
          </ContactLink>
        }
        // The site's one intro pair (owner review, 2 Dec 2026: at most two actions). The email stays one tap away on
        // the contact rail and the contact page.
        secondary={{ href: href("/contact"), label: c.closeSecondary }}
        // Support has no product subject: the end side states the warranty's terms at a glance (round 4).
        media={<SupportTicket />}
      />
      <div className="ed-layout wrap">
        <OnThisPage
          labels={{ wide: t.editorial.onThisPage, narrow: t.editorial.jumpTo }}
          items={SUPPORT_SECTIONS.map((id) => ({ id, text: headings[id] }))}
        />
        <SupportSections />
      </div>
      <ClosePanel
        id="support-close-title"
        heading={c.closeHeading}
        body={c.closeBody}
        action={{ href: href("/quote"), label: c.closeAction }}
        secondary={{ href: href("/contact"), label: c.closeSecondary }}
      />
      <MomentTrigger />
    </main>
  );
}

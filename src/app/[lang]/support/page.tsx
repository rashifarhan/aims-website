import type { Metadata } from "next";
import { ContactLink } from "@/components/contact/ContactLink";
import { PillArrow } from "@/components/inside/StagePill";
import { ClosePanel } from "@/components/ui/ClosePanel";
import { FaqSection } from "@/components/ui/FaqSection";
import { PageIntro } from "@/components/page-intro/PageIntro";
import { SupportWarranty } from "@/components/company/SupportWarranty";
import { EditorialBlocks } from "@/components/editorial/EditorialBlocks";
import { JourneyBand } from "@/components/home-inside/JourneyBand";
import { ScrollReveals } from "@/components/inside/ScrollReveals";
import { faqItems } from "@/content/pages";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { publishableQuestions } from "@/lib/editorial";
import { alternates } from "@/lib/seo";
import { CONTACT, whatsappUrl } from "@/lib/site";
import "@/components/inside/skin.css";
import "@/components/editorial/editorial.css";
import "@/components/company/company.css";
import "@/components/home-inside/home-inside.css";

export async function generateMetadata(): Promise<Metadata> {
  const { support: c } = await getDictionary();
  return { title: c.metaTitle, description: c.metaDescription, alternates: alternates(await getLocale(), "/support") };
}

/**
 * Support & warranty (Master Plan 12 #10, T10; Design Doc 10.1): /zkteco-warranty-policy and /faq 301 here
 * (#warranty, #faq). The actions are WhatsApp and email, AIMS's published channels; AIMS names no support phone line,
 * so none is chosen for it (CLAUDE.md open questions). Round 4 (owner, 2 Dec 2026): the shared page intro with the
 * support facts on its ticket, the warranty beside its heading, home's job ticket for the three support steps (the
 * dark band and the dealt moment) and the two-column FAQ. The answers are AIMS's published text, English on /ar too.
 */
export default async function Support() {
  const t = await getDictionary();
  const locale = await getLocale();
  const c = t.support;
  const href = (p: string) => localePath(locale, p);
  const i = t.home.inside;
  const questions = publishableQuestions(faqItems());
  return (
    <main id="main" className="d2 w-full flex-1">
      <PageIntro
        id="hero-title"
        crumbs={[
          { href: href("/"), label: t.common.home },
          { href: href("/support"), label: c.crumb },
        ]}
        title={c.title}
        lead={c.lead}
        // The home pair, two actions at most (owner review, 2 Dec 2026): WhatsApp and email, AIMS's published support
        // channels. The contact page stays one step away in the closing band's secondary action.
        primary={
          <ContactLink kind="whatsapp" href={whatsappUrl()} className="in-pill">
            {c.whatsapp}
            <PillArrow />
          </ContactLink>
        }
        secondary={{ href: `mailto:${CONTACT.email}`, label: c.email }}
        ticket={{
          // The warranty terms as the policy and the steps below state them; the two published channels.
          title: c.ticket.title,
          rows: [
            { label: c.ticket.warranty, value: t.services.ticket.warrantyValue },
            { label: c.ticket.repair, value: c.ticket.repairValue },
            { label: c.ticket.whatsapp, value: <span dir="ltr">{CONTACT.lines.mobile.display}</span> },
            { label: c.ticket.email, value: <span dir="ltr">{CONTACT.email}</span> },
          ],
        }}
      />
      <SupportWarranty />
      <JourneyBand
        id="process"
        eyebrow={c.kickers.process}
        heading={c.processHeading}
        lead={c.processLead}
        ownerLabel={c.owner}
        ticket={{ title: c.ticket.job, place: i.ticketPlace, done: i.done, now: i.now }}
        steps={c.steps.map((step) => ({ title: step.title, body: step.body, who: step.owner, points: [] }))}
      />
      <FaqSection
        id="faq-title"
        anchor="faq"
        title={c.faqHeading}
        lead={c.faqNote}
        items={questions.map((q) => ({ q: q.question, a: <EditorialBlocks blocks={q.answer} level={3} /> }))}
        lang="en"
        dir="ltr"
      />
      <ClosePanel
        id="support-close-title"
        heading={c.closeHeading}
        body={c.closeBody}
        action={{ href: href("/quote"), label: c.closeAction }}
        secondary={{ href: href("/contact"), label: c.closeSecondary }}
      />
      <ScrollReveals />
    </main>
  );
}

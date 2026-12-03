import { EditorialBlocks } from "@/components/editorial/EditorialBlocks";
import { warrantyPage } from "@/content/pages";
import { getDictionary } from "@/i18n/dictionaries";
import { Ticket } from "@/components/inside/Ticket";
import { CONTACT } from "@/lib/site";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

/**
 * ZKTeco's warranty policy (Master Plan 12 #10; /zkteco-warranty-policy 301s to #warranty). The policy is AIMS's
 * published text, English on /ar too. Round 4 (owner, 2 Dec 2026): home's section heading, held beside the long text
 * as the FAQ's is, instead of a narrow reading column with an index.
 */
export async function SupportWarranty() {
  const { support: c } = await getDictionary();
  return (
    <Section id="warranty" labelledBy="warranty-title">
      <div className="co-warranty">
        <div className="co-warranty-intro">
          <SectionHeader
            id="warranty-title"
            kicker={c.kickers.warranty}
            title={c.warrantyHeading}
            lead={c.warrantyNote}
          />
          {/* The two channels that stood in the hero's ticket (owner review, 3 Dec 2026: heroes are copy only). The
              warranty term and repair time it also held are in the policy and the steps on this page. */}
          <Ticket
            title={c.ticket.title}
            rows={[
              { label: c.ticket.whatsapp, value: <span dir="ltr">{CONTACT.lines.mobile.display}</span> },
              { label: c.ticket.email, value: <span dir="ltr">{CONTACT.email}</span> },
            ]}
          />
        </div>
        <EditorialBlocks blocks={warrantyPage().blocks} level={3} />
      </div>
    </Section>
  );
}

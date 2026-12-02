import { EditorialBlocks } from "@/components/editorial/EditorialBlocks";
import { warrantyPage } from "@/content/pages";
import { getDictionary } from "@/i18n/dictionaries";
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
        </div>
        <EditorialBlocks blocks={warrantyPage().blocks} level={3} />
      </div>
    </Section>
  );
}

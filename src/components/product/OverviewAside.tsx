import { AddToQuote, type AddToQuoteLabels } from "@/components/catalogue/AddToQuote";
import { ContactLink } from "@/components/contact/ContactLink";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/site";
import type { DataAttrs } from "./englishData";
import { ModelChip } from "./ModelChip";

export type OverviewBuy = {
  slug: string;
  model: string;
  name: string;
  whatsappMessage: string;
  /** Names the card for screen readers: "Add the F18 to your quote". */
  label: string;
  labels: AddToQuoteLabels & { askWhatsapp: string };
};

/**
 * The card beside the overview from 1024px (owner review, 2 Dec 2026: the copy alone left half the section empty).
 * It stays in view while the buyer reads, so the decision made in the copy can be acted on there. The same
 * AddToQuote as the first screen, so both show one added state. Phones have the sticky purchase bar instead.
 */
export function OverviewAside({ buy, data }: { buy: OverviewBuy; data: DataAttrs }) {
  return (
    <aside aria-label={buy.label} className="pd-aside">
      <ModelChip model={buy.model} />
      <p className="pd-aside-name" {...data}>
        {buy.name}
      </p>
      <AddToQuote
        slug={buy.slug}
        name={buy.name}
        labels={buy.labels}
        className="w-full"
        buttonClassName="w-full whitespace-nowrap"
      />
      <ContactLink
        kind="whatsapp"
        href={whatsappUrl(buy.whatsappMessage)}
        className="home-button home-button-outline home-button-whatsapp w-full"
      >
        <WhatsAppIcon width={18} height={18} />
        {buy.labels.askWhatsapp}
      </ContactLink>
    </aside>
  );
}

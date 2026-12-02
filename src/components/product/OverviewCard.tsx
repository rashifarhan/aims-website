import { AddToQuote, type AddToQuoteLabels } from "@/components/catalogue/AddToQuote";
import { ContactLink } from "@/components/contact/ContactLink";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/site";
import { ModelChip } from "./ModelChip";

type Props = {
  slug: string;
  model: string;
  name: string;
  label: string;
  whatsappMessage: string;
  labels: AddToQuoteLabels & { askWhatsapp: string };
};

/**
 * The overview's sticky end column (owner review, 2 Dec 2026: the right half of the section was empty): the model,
 * its name and the two purchase actions stay in view while the copy scrolls. Hidden below 1024px, where the sticky
 * purchase bar already carries Add to quote (Design Doc 6).
 */
export function OverviewCard({ slug, model, name, label, whatsappMessage, labels }: Props) {
  return (
    <aside aria-label={label} className="product-overview-card">
      <ModelChip model={model} />
      <p className="product-overview-card-name">{name}</p>
      <AddToQuote slug={slug} name={name} labels={labels} size="lg" buttonClassName="w-full" className="w-full" />
      <ContactLink
        kind="whatsapp"
        href={whatsappUrl(whatsappMessage)}
        className="home-button home-button-outline home-button-whatsapp w-full"
      >
        <WhatsAppIcon width={18} height={18} />
        {labels.askWhatsapp}
      </ContactLink>
    </aside>
  );
}

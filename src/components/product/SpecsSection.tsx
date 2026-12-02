import { ContactLink } from "@/components/contact/ContactLink";
import { ArrowIcon } from "@/components/icons";
import { Section } from "@/components/ui/Section";
import type { SpecHints } from "@/content/glossary";
import type { Product } from "@/content/schema";
import { whatsappUrl } from "@/lib/site";
import type { DataAttrs } from "./englishData";
import { SpecList } from "./SpecList";

type Props = {
  p: Pick<Product, "specs">;
  heading: string;
  hints: SpecHints;
  /** Shown when AIMS publishes no spec rows: say so, and offer a way to ask (CLAUDE.md 1). */
  empty: { body: string; ask: string; message: string };
  data: DataAttrs;
  ground: "paper" | "band";
};

/**
 * Specifications as a full-width table (owner review, 2 Dec 2026): no photograph here, since AIMS has one picture
 * per product and the first screen already shows it whole; the same photo twice is noise.
 */
export function SpecsSection({ p, heading, hints, empty, data, ground }: Props) {
  return (
    <Section ground={ground} labelledBy="specs">
      <h2 id="specs" className="section-title mb-8 lg:mb-10">
        {heading}
      </h2>
      {p.specs.length > 0 ? (
        <SpecList groups={p.specs} hints={hints} data={data} />
      ) : (
        <div className="ui-panel max-w-2xl">
          <p className="text-ink-700">{empty.body}</p>
          <ContactLink kind="whatsapp" href={whatsappUrl(empty.message)} className="home-text-link">
            {empty.ask}
            <ArrowIcon width={16} height={16} className="home-action-arrow rtl:-scale-x-100" />
          </ContactLink>
        </div>
      )}
    </Section>
  );
}

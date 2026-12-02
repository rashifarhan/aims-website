import { getDictionary } from "@/i18n/dictionaries";
import { CUSTOMER_REVIEWS } from "@/lib/site";
import { ReviewList } from "@/components/home/ReviewList";
import { SectionHeader } from "./SectionHeader";
import { Section } from "./Section";

/** The home page's published reviews as a section of their own (solutions hub, /services, /about). */
export async function ReviewsSection({ id }: { id: string }) {
  if (CUSTOMER_REVIEWS.length === 0) return null;
  const t = await getDictionary();
  return (
    <Section labelledBy={id} className="reviews-section">
      <SectionHeader id={id} kicker={t.common.kickers.reviews} title={t.home.proof.reviews} />
      <ReviewList />
    </Section>
  );
}

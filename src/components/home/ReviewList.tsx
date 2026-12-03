import { getDictionary } from "@/i18n/dictionaries";
import { CUSTOMER_REVIEWS } from "@/lib/site";
import "./figures.css";

/**
 * The reviews AIMS publishes, quoted verbatim with their five-star rating, as white cards on the studio ground (home
 * figures, ui/ReviewsSection). English and as published inside Arabic pages. With no reviews on file nothing renders.
 */
export async function ReviewList() {
  if (CUSTOMER_REVIEWS.length === 0) return null;
  const t = await getDictionary();
  return (
    <ul className="hf-reviews">
      {CUSTOMER_REVIEWS.map((r) => (
        <li key={r.name}>
          <p className="hf-stars" role="img" aria-label={t.home.reviews.rating.replace("{count}", String(r.rating))}>
            {"★".repeat(r.rating)}
          </p>
          <blockquote lang="en" dir="ltr">
            {r.excerpt}
          </blockquote>
          <p className="hf-who">
            <strong lang="en">{r.name}</strong> · <span lang="en">{r.place}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

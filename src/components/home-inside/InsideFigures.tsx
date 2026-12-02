import { getDictionary } from "@/i18n/dictionaries";
import { COMPANY_FIGURES, CUSTOMER_REVIEWS } from "@/lib/site";
import { ReviewTicket } from "@/components/inside/ReviewTicket";
import { CountUpFigure } from "@/components/home/CountUpFigure";

type Props = {
  id?: string;
  eyebrow?: string;
  heading?: string;
  lead?: string;
  /** The four company figures, counted up once (the site's one count: home, /about and /services only). */
  figures?: boolean;
  ground?: "paper" | "night";
  /** On an inner page the section is as tall as its content, not a full screen as on home. */
  fit?: boolean;
};

/**
 * AIMS in figures (direction 2): the four company figures as one long ticket stub, then AIMS's published reviews,
 * verbatim, each on a ticket (inside/ReviewTicket). The figures count up once (CountUpFigure); the server renders the
 * final numbers. Inner pages reuse it (owner, 2 Dec 2026): /about and /services with the count, the solutions hub
 * with the reviews alone on the night band, where the tickets keep their cream.
 */
export async function InsideFigures({
  id = "figures",
  eyebrow,
  heading,
  lead,
  figures = true,
  ground = "paper",
  fit = false,
}: Props) {
  const t = await getDictionary();
  const p = t.home.proof;
  const titleId = `${id}-title`;
  return (
    <section id={id} className={`in-${ground} in-section hf${fit ? "in-fit" : ""}`} aria-labelledby={titleId}>
      <div className="hf-top" data-reveal>
        <div>
          <p className="in-eyebrow">{eyebrow ?? p.label}</p>
          <h2 id={titleId} className="in-h2">
            {heading ?? t.home.inside.figuresHeading}
          </h2>
          {lead && <p className="in-lead">{lead}</p>}
        </div>
      </div>
      {figures && (
        <ul className="hf-row" data-count-group data-reveal>
          {COMPANY_FIGURES.map(({ key, value, suffix }, order) => (
            <li key={key}>
              <p className="hf-figure">
                <CountUpFigure value={value} suffix={suffix} order={order} />
              </p>
              <p className="in-mono hf-label">{p[key]}</p>
            </li>
          ))}
        </ul>
      )}
      <div className="hf-reviews" data-reveal>
        {/* With the figures the reviews are a sub-part; alone, the section heading already names them. */}
        {figures && <h3 className="in-mono">{p.reviews}</h3>}
        <ul className="rv-grid">
          {CUSTOMER_REVIEWS.map((review, i) => (
            <li key={review.name}>
              <ReviewTicket review={review} index={i} total={CUSTOMER_REVIEWS.length} labels={t.home.reviews} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

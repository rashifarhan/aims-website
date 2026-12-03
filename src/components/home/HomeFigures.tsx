import { getDictionary } from "@/i18n/dictionaries";
import { COMPANY_FIGURES, ZKTECO_AUTHORIZATION_CONFIRMED } from "@/lib/site";
import { FloodHead } from "@/components/families/FloodHead";
import { FloodSection } from "@/components/families/FloodSection";
import { ReviewList } from "./ReviewList";
import "./figures.css";

/**
 * AIMS in figures, on the studio ground: the ZKTeco line, the four company figures (site.ts, CLAUDE.md Truth), and the
 * three reviews AIMS publishes, quoted verbatim with their five-star rating (ReviewList).
 */
export async function HomeFigures() {
  const t = await getDictionary();
  const p = t.home.proof;
  return (
    <FloodSection id="figures" tone="studio" labelledBy="figures-title" comb="top-end">
      <FloodHead
        id="figures-title"
        kicker={p.label}
        title={p.points.team.title}
        // Claims policy (Design Doc 3.1): the line shows exactly when AIMS has confirmed it (site.ts flag).
        lead={ZKTECO_AUTHORIZATION_CONFIRMED ? t.common.partnerConfirmed : t.common.partner}
      />
      <dl className="hf-figures">
        {COMPANY_FIGURES.map((f) => (
          <div key={f.key}>
            <dt>{p[f.key]}</dt>
            <dd dir="ltr">
              {f.value.toLocaleString("en")}
              {f.suffix}
            </dd>
          </div>
        ))}
      </dl>
      <h3 className="hf-reviews-title">{p.reviews}</h3>
      <ReviewList />
    </FloodSection>
  );
}

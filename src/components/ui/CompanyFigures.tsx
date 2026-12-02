import { getDictionary } from "@/i18n/dictionaries";
import { COMPANY_FIGURES, ZKTECO_AUTHORIZATION_CONFIRMED } from "@/lib/site";
import { CountUpFigure } from "@/components/home/CountUpFigure";
import { SectionHeader } from "./SectionHeader";
import { Section } from "./Section";
import "@/components/home/figures.css";

/**
 * The home page's figures row on an inner page (owner, 2 Dec 2026: the one count, on /about and /services): the
 * four company figures from site.ts, counted up once when the row comes into view (CountUpFigure; the server
 * render and reduced motion show the final figures).
 */
export async function CompanyFigures({ id, title }: { id: string; title?: string }) {
  const t = await getDictionary();
  const p = t.home.proof;
  return (
    <Section labelledBy={id} className="company-figures">
      <SectionHeader
        id={id}
        kicker={p.label}
        title={title ?? p.points.team.title}
        // Claims policy (Design Doc 3.1): the line shows exactly when AIMS has confirmed it (site.ts flag).
        lead={ZKTECO_AUTHORIZATION_CONFIRMED ? t.common.partnerConfirmed : t.common.partner}
      />
      <dl className="hf-figures" data-count-group>
        {COMPANY_FIGURES.map((f, order) => (
          <div key={f.key}>
            <dt>{p[f.key]}</dt>
            <dd>
              <CountUpFigure value={f.value} suffix={f.suffix} order={order} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

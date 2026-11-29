import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { StagePill } from "@/components/inside/StagePill";

/**
 * The closing stage (direction 2): the giant QUOTE, the ask and two actions; no product photograph (owner review,
 * 29 Nov 2026: it added nothing to the ask). The word is decorative; the heading carries the ask.
 */
export async function InsideClose() {
  const t = await getDictionary();
  const locale = await getLocale();
  const c = t.home.closing;
  return (
    <section id="close" className="in-stage hc" aria-labelledby="closing-title">
      <p className="in-word hc-word" aria-hidden="true" dir="ltr">
        {t.home.inside.closeWord}
      </p>
      <div className="hc-copy" data-reveal>
        <h2 id="closing-title" className="in-h2">
          {c.heading}
        </h2>
        <p className="in-lead">{c.body}</p>
        <div className="hc-actions">
          <StagePill href={localePath(locale, "/quote")}>{c.action}</StagePill>
          <Link href={localePath(locale, "/products")} className="in-link">
            {c.secondary}
          </Link>
        </div>
      </div>
    </section>
  );
}

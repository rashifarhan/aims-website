import type { ReactElement, ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { getDictionary } from "@/i18n/dictionaries";
import { IntroActions, type IntroAction } from "./IntroActions";
import "@/components/inside/inside.css";
import "./page-intro.css";

type Props = {
  id: string;
  /** Left out only where the page has no place in the site (the 404), so no trail or BreadcrumbList is claimed. */
  crumbs?: Crumb[];
  title: string;
  /** AIMS's English title on an Arabic page keeps lang="en" (CLAUDE.md §7: a blog article). */
  titleLang?: "en";
  /** One line; a node when it is more than text (an article's date, a lead that waits for the selection). */
  lead?: ReactNode;
  primary?: IntroAction | ReactElement;
  secondary?: IntroAction;
  fact?: ReactNode;
  /** A form page (contact, quote) keeps its intro short, so the form starts on the first screen
   * (client decision, 28 Nov 2026: nothing stands between a visitor and what they came to do). */
  compact?: boolean;
  /** Anything the first screen needs under the actions (the 404's model-code search and popular searches). */
  children?: ReactNode;
};

/**
 * The first screen of every inner page, direction 2: copy only (owner review, 3 Dec 2026). Crumbs, the H1, the lead
 * and at most two actions, all at the start with the full content width, so the title is never squeezed into a narrow
 * column by a picture beside it. The product page (ProductHero) is the one inner page whose photograph is the content.
 * The home hero's giant word and dark stage are the home page's alone. The copy rises once on load, then it stands
 * (CLAUDE.md §3).
 */
export async function PageIntro(props: Props) {
  const { id, crumbs, title, titleLang, lead, primary, secondary, fact, compact, children } = props;
  const t = await getDictionary();
  return (
    <section className="pi in-paper" data-compact={compact ? "" : undefined} aria-labelledby={id} data-enter>
      <div className="pi-copy">
        {crumbs && <Breadcrumbs items={crumbs} label={t.common.breadcrumb} />}
        <h1 id={id} lang={titleLang} dir={titleLang ? "ltr" : undefined}>
          {title}
        </h1>
        {typeof lead === "string" ? <p className="pi-lead">{lead}</p> : lead && <div className="pi-lead">{lead}</div>}
        <IntroActions primary={primary} secondary={secondary} />
        {fact && <p className="pi-fact">{fact}</p>}
        {children}
      </div>
    </section>
  );
}

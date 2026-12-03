import { isValidElement, type ReactElement, type ReactNode } from "react";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { ArrowIcon } from "@/components/icons";
import { Magnetic } from "./Magnetic";
import { StudioComb } from "./StudioComb";
import { StudioGlow } from "./StudioGlow";
import { getDictionary } from "@/i18n/dictionaries";
import "@/components/motion/entrance.css";

type Action = { href: string; label: string };

/** About where a 1440 page title's first line passes 1000px, the start of the honeycomb's corner. */
const LONG_TITLE = 30;

type Props = {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  /** AIMS's English title on an Arabic page keeps lang="en" (CLAUDE.md §7). */
  titleLang?: "en";
  lead?: ReactNode;
  /** At most two actions (CLAUDE.md §2): a link, or a ready element when it does more than navigate. */
  primary?: Action | ReactElement;
  secondary?: Action | ReactElement;
  /** The h1's id, which names the hero's region; one hero per page. */
  id?: string;
  /** The honeycomb in the top-end corner (owner, 3 Dec 2026); on by default for every intro page. */
  comb?: boolean;
};

/**
 * The one inner-page hero: copy only (owner, 3 Dec 2026), so the title and lead take the content width instead of a
 * narrow column beside a picture. The product page and the home page keep their own heroes. It enters once on load and
 * then stands (CLAUDE.md §3; taste motion.md "The hero's entrance"): `data-enter` marks it for the gate, the title
 * rises from its mask (the shared AIMS entrance, motion/entrance.css), and `.hero-enter` (ui/sections.css) rises the
 * rest of the copy in turn; reduced motion rests. It stands on the page's studio ground, lit from above, with the
 * faint honeycomb in its top-end corner (owner, 3 Dec 2026), each page's scatter seeded by its title.
 */
export async function PageHero(props: Props) {
  const { crumbs, eyebrow, title, titleLang, lead, id = "hero-title", comb = true } = props;
  const t = await getDictionary();
  return (
    // Inner pages open calm and light (owner feedback, 1 Dec 2026): the home hero's dark family ground and giant
    // word are the home page's alone.
    <section className="page-hero aims-hero" aria-labelledby={id} data-enter>
      <StudioGlow preset="hero" />
      {/* A title over about 30 characters reaches toward the corner at 1440, so its comb stays above it. */}
      {comb && <StudioComb place="hero" seed={title} tight={title.length > LONG_TITLE} />}
      {/* One in-flow .wrap, the content line every section shares (layout-v4.md 2, SR-6). */}
      <div className="wrap">
        <Breadcrumbs label={t.common.breadcrumb} items={crumbs} />
        <div className="page-hero-copy">
          {eyebrow && <p className="page-hero-eyebrow hero-enter">{eyebrow}</p>}
          <h1 id={id} className="aims-headline-mask" lang={titleLang} dir={titleLang ? "ltr" : undefined}>
            <span className="aims-headline">{title}</span>
          </h1>
          {typeof lead === "string" ? (
            <p className="page-hero-lead hero-enter">{lead}</p>
          ) : (
            lead && <div className="page-hero-lead hero-enter">{lead}</div>
          )}
          {(props.primary || props.secondary) && (
            <div className="page-hero-actions hero-enter">
              {props.primary && renderAction(props.primary, "home-button")}
              {props.secondary && renderAction(props.secondary, "home-secondary")}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function renderAction(action: Action | ReactElement, className: string) {
  if (isValidElement(action)) return action;
  if (className !== "home-button")
    return (
      <Link href={action.href} className={className}>
        {action.label}
      </Link>
    );
  // The primary leans toward a fine pointer, as on the home hero (premium pass, client decision 7).
  return (
    <Magnetic className="page-hero-primary">
      <Link href={action.href} className={className}>
        {action.label}
        <ArrowIcon width="18" height="18" className="home-action-arrow rtl:-scale-x-100" />
      </Link>
    </Magnetic>
  );
}

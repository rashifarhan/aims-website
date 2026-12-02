import Image from "next/image";
import type { CSSProperties, ReactElement, ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { Ticket, type TicketRow } from "@/components/inside/Ticket";
import { getDictionary } from "@/i18n/dictionaries";
import { IntroActions, type IntroAction } from "./IntroActions";
import "@/components/inside/inside.css";
import "./page-intro.css";

type Photo = { src: string; w: number; h: number; alt: string };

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
  /** Facts on a cream ticket at the end side: only what src/lib/site.ts states (CLAUDE.md, Truth). */
  ticket?: { title: string; rows: TicketRow[]; note?: string };
  /** AIMS's own product photograph at the end side, large and whole on a plain light surface. */
  photo?: Photo;
  /** Any other picture at the end side, standing straight on the cream with no panel (a solution's line-up). */
  visual?: ReactNode;
  /** A form page (contact, quote) keeps its intro short, so the form starts on the first screen
   * (client decision, 28 Nov 2026: nothing stands between a visitor and what they came to do). */
  compact?: boolean;
  /** Anything the first screen needs under the actions (the 404's model-code search and popular searches). */
  children?: ReactNode;
};

/**
 * The first screen of every inner page, direction 2 (owner feedback, 1 Dec 2026): calm and light. Crumbs, the H1,
 * lead and at most two actions at the start; the page's facts on a ticket or its product photograph at the end. The
 * home hero's giant word and dark stage are the home page's alone, so none of them is repeated here. The copy rises
 * once on load, then everything stands (CLAUDE.md §3).
 */
export async function PageIntro(props: Props) {
  const { id, crumbs, title, titleLang, lead, primary, secondary, fact, ticket, photo, visual, compact, children } =
    props;
  const t = await getDictionary();
  return (
    <section
      className="pi in-paper"
      data-compact={compact ? "" : undefined}
      data-side={ticket || photo || visual ? "" : undefined}
      aria-labelledby={id}
      data-enter
    >
      <div className="pi-grid">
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
        {ticket && (
          <div className="pi-side">
            <Ticket title={ticket.title} titleAs="h2" rows={ticket.rows} className="pi-ticket" />
            {ticket.note && <p className="pi-note">{ticket.note}</p>}
          </div>
        )}
        {photo && (
          <div
            className="pi-photo"
            // Never shown past the photograph's own pixels, so no small AIMS photograph is upscaled (taste photo-upscale).
            style={{ "--native-w": `${photo.w}px`, "--native-h": `${photo.h}px` } as CSSProperties}
          >
            <div className="pi-photo-in">
              {/* The LCP element: the only preloaded image on the page; the surface's fixed ratio keeps CLS at 0. */}
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 36rem, 90vw" preload />
            </div>
          </div>
        )}
        {visual && <div className="pi-visual">{visual}</div>}
      </div>
    </section>
  );
}

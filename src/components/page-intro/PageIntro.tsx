import Image from "next/image";
import Link from "next/link";
import { isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { StagePill } from "@/components/inside/StagePill";
import { Ticket, type TicketRow } from "@/components/inside/Ticket";
import { getDictionary } from "@/i18n/dictionaries";
import "@/components/inside/inside.css";
import "./page-intro.css";

type Action = { href: string; label: string };
type Photo = { src: string; w: number; h: number; alt: string };

/** A link with a query string is not prefetched: such links loop through the locale rewrite (lib/prefetchSafe.ts). */
const noPrefetch = (href: string) => (href.includes("?") ? false : undefined);

type Props = {
  id: string;
  crumbs: Crumb[];
  title: string;
  lead: string;
  primary?: Action | ReactElement;
  secondary?: Action;
  fact?: ReactNode;
  /** Facts on a cream ticket at the end side: only what src/lib/site.ts states (CLAUDE.md, Truth). */
  ticket?: { title: string; rows: TicketRow[]; note?: string };
  /** AIMS's own product photograph at the end side, large and whole on a plain light surface. */
  photo?: Photo;
  /** A form page (contact, quote) keeps its intro short, so the form starts on the first screen
   * (client decision, 28 Nov 2026: nothing stands between a visitor and what they came to do). */
  compact?: boolean;
};

/**
 * The first screen of every inner page, direction 2 (owner feedback, 1 Dec 2026): calm and light. Crumbs, the H1,
 * lead and at most two actions at the start; the page's facts on a ticket or its product photograph at the end. The
 * home hero's giant word and dark stage are the home page's alone, so none of them is repeated here. The copy rises
 * once on load, then everything stands (CLAUDE.md §3).
 */
export async function PageIntro(props: Props) {
  const { id, crumbs, title, lead, primary, secondary, fact, ticket, photo, compact } = props;
  const t = await getDictionary();
  return (
    <section
      className="pi in-paper"
      data-compact={compact ? "" : undefined}
      data-side={ticket || photo ? "" : undefined}
      aria-labelledby={id}
      data-enter
    >
      <div className="pi-grid">
        <div className="pi-copy">
          <Breadcrumbs items={crumbs} label={t.common.breadcrumb} />
          <h1 id={id}>{title}</h1>
          <p className="pi-lead">{lead}</p>
          {(primary || secondary) && (
            <div className="pi-actions">
              {primary &&
                (isValidElement(primary) ? (
                  primary
                ) : (
                  <StagePill href={primary.href} prefetch={noPrefetch(primary.href)}>
                    {primary.label}
                  </StagePill>
                ))}
              {secondary && (
                <Link href={secondary.href} className="in-link" prefetch={noPrefetch(secondary.href)}>
                  {secondary.label}
                </Link>
              )}
            </div>
          )}
          {fact && <p className="pi-fact">{fact}</p>}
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
      </div>
    </section>
  );
}

import Link from "next/link";
import type { JourneyStep } from "./journeySteps";
import { JourneyTicketMotion } from "./JourneyTicketMotion";

const pad = (n: number) => String(n).padStart(2, "0");

type Props = {
  id: string;
  eyebrow: string;
  heading: string;
  lead: string;
  /** The outline pill under the lead (home: "How AIMS works" → services). */
  link?: { href: string; label: string };
  /** The "Who" label before each step's owner. */
  ownerLabel: string;
  ticket: { title: string; place: string; done: string; now: string };
  steps: readonly JourneyStep[];
  /**
   * The page's dealt moment: the band pins and each step is punched in turn as the page scrolls (JourneyTicketMotion).
   * At most one pinned sequence per page, so a page whose moment is elsewhere shows the ticket and the steps as a list.
   */
  pinned?: boolean;
};

/**
 * The job ticket on the stage's ground (direction 2): home's "How AIMS works" and, since round 4 (owner, 2 Dec 2026),
 * the dark mid-page band of the inner pages ("how a project runs" on /services and the solution pages). The ticket
 * repeats the list, so it is hidden from screen readers; the list of steps is the content. Without JavaScript, under
 * reduced motion or unpinned, the steps simply follow one another beside the ticket; unpinned, its blocks rise as
 * they enter like home's other sections (ScrollReveals), never while the pin drives them.
 */
export function JourneyBand({ id, eyebrow, heading, lead, link, ownerLabel, ticket, steps, pinned = true }: Props) {
  const titleId = `${id}-title`;
  return (
    <section id={id} className="hj in-stage" aria-labelledby={titleId} data-static={pinned ? undefined : ""}>
      <div className="hj-pin">
        <div className="hj-grid">
          <div className="hj-head" data-reveal={pinned ? undefined : ""}>
            <p className="in-eyebrow">{eyebrow}</p>
            <h2 id={titleId} className="in-h2">
              {heading}
            </h2>
            <p className="in-lead">{lead}</p>
            {link && (
              <Link href={link.href} className="in-link">
                {link.label}
              </Link>
            )}
            <p className="hj-count" aria-hidden="true" dir="ltr">
              <span className="hj-count-now">{pad(1)}</span>
              <span className="hj-count-total"> / {pad(steps.length)}</span>
            </p>
          </div>
          <div className="hj-ticket in-ticket" aria-hidden="true" data-reveal={pinned ? undefined : ""}>
            <p className="hj-ticket-head in-mono">
              <span>{ticket.title}</span>
              <span>{ticket.place}</span>
            </p>
            {steps.map((step, k) => (
              <div key={step.title} className="hj-row" data-state={pinned && k === 0 ? "now" : "next"}>
                <i className="hj-hole" />
                <b>{step.title}</b>
                <span className="hj-state in-mono">
                  <span className="hj-done">{ticket.done}</span>
                  <span className="hj-now">{ticket.now}</span>
                  <span className="hj-next">{pad(k + 1)}</span>
                </span>
              </div>
            ))}
          </div>
          <ol className="hj-steps" data-reveal={pinned ? undefined : ""}>
            {steps.map((step, k) => (
              <li key={step.title} className="hj-step" data-active={k === 0 || undefined}>
                <h3>
                  <span className="hj-step-number in-mono" aria-hidden="true">
                    {pad(k + 1)}
                  </span>
                  {step.title}
                </h3>
                <p>{step.body}</p>
                <p className="hj-who in-mono">
                  {ownerLabel}: {step.who}
                </p>
                {step.points.length > 0 && (
                  <ul>
                    {step.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {step.link && (
                  <Link href={step.link.href} className="in-link">
                    {step.link.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
      {pinned && <JourneyTicketMotion sectionId={id} />}
    </section>
  );
}

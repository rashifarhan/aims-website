import { isValidElement, type ReactElement } from "react";
import Link from "next/link";
import { StagePill } from "@/components/inside/StagePill";
import { Magnetic } from "./Magnetic";
import { Section } from "./Section";
import { Ridges } from "./Ridges";
import "@/components/inside/inside.css";

type Action = { href: string; label: string };

/**
 * The one closing panel (design-taste-frontend one system; Design Doc 2, principle 1): a heading, one line of body,
 * one main action and at most one link. Premium pass (client decisions, 24 Nov 2026): a full-width night-green band,
 * centred over the ridge motif, with the inverted signature button, so the page's last ask reads as its most
 * important. The action is a link, or a ready element when it does more than navigate (software's add-to-quote
 * button). Every page that closes with an ask uses this band, the solution and location pages included (client
 * request, 25 Nov 2026: their small mint panel read as a weaker, different ending). Its two actions are the home
 * page's pair, the pill with the arrow circle and the outline pill, as on the home close (owner review, 2 Dec 2026).
 */
export function ClosePanel({
  id,
  heading,
  body,
  action,
  secondary,
}: {
  id: string;
  heading: string;
  body: string;
  action: Action | ReactElement;
  secondary?: Action;
}) {
  const panel = (
    <div className="ui-close-panel">
      <div className="ui-close-copy">
        <h2 id={id} className="ui-close-title" data-heading-reveal>
          {heading}
        </h2>
        <p className="ui-close-body">{body}</p>
      </div>
      <div className="ui-close-actions">
        {isValidElement(action) ? (
          action
        ) : (
          <Magnetic>
            <StagePill href={action.href}>{action.label}</StagePill>
          </Magnetic>
        )}
        {secondary && (
          <Link href={secondary.href} className="in-link">
            {secondary.label}
          </Link>
        )}
      </div>
    </div>
  );
  return (
    <Section ground="night" labelledBy={id} className="ui-close">
      <Ridges className="close-ridges" />
      {panel}
    </Section>
  );
}

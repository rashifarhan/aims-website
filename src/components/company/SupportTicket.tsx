import { ShieldIcon } from "@/components/icons";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * Support's hero visual (round 4, 2 Dec 2026: a facts ticket where the page has no product subject). Every row
 * repeats what the page already states: ZKTeco's one-year limited warranty, the 15-working-day repair term from the
 * warranty policy, and the two published channels (CLAUDE.md §1).
 */
export async function SupportTicket() {
  const { support: c } = await getDictionary();
  return (
    <div className="co-ticket">
      <p className="co-ticket-head">
        <span className="co-ticket-icon" aria-hidden="true">
          <ShieldIcon width="20" height="20" />
        </span>
        {c.ticket.label}
      </p>
      <dl>
        {c.ticket.rows.map((row) => (
          <div key={row.term}>
            <dt>{row.term}</dt>
            <dd>
              <span className="co-ticket-value">{row.value}</span>
              <span className="co-ticket-note">{row.note}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

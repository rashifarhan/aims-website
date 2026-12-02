import type { Contact } from "./request";

/**
 * Submission (Plan ch. 16): the enquiry opens in the buyer's own email app, addressed to AIMS sales, so the site
 * needs no form backend and every request reaches the inbox AIMS already answers (client decision, 2 Dec 2026).
 */
export type QuoteReceipt = { reference: string; channel: Contact["replyBy"] };

/** A mailto: link with the subject and body encoded, so line breaks and "&" survive into the email. */
export function mailtoUrl(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

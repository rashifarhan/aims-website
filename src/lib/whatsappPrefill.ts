/**
 * The text a WhatsApp chat opens with (owner, 3 Dec 2026: page-aware prefills). A page that has a subject (a
 * solution, a software platform) names it; the support page asks what the support is for; everywhere else the
 * generic greeting stands. Labels come from the dictionary, so the text follows the page language.
 */
export type PrefillLabels = {
  /** The generic greeting (contactRail.message). */
  message: string;
  /** "Hi AIMS, I'd like more details about {topic}." */
  about: string;
  /** Ends with ": " so the buyer completes the sentence. */
  support: string;
};

export function whatsappPrefill(labels: PrefillLabels, context?: { topic?: string; support?: boolean }): string {
  if (context?.support) return labels.support;
  const topic = context?.topic?.trim();
  return topic ? labels.about.replace("{topic}", topic) : labels.message;
}

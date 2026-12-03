/**
 * WhatsApp opening lines that know the page (round 6, owner: a chat that starts "I have a question about Access
 * control" saves the buyer retyping the context). `template` carries a {subject} slot; with no subject the page
 * has no context, so there is no prefilled text and the link opens the plain chat.
 */
export function pageMessage(template: string, subject?: string): string | undefined {
  const name = subject?.trim();
  if (!template.includes("{subject}")) return template;
  return name ? template.replace("{subject}", name) : undefined;
}

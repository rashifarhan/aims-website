import type { ReactNode } from "react";

type Props = {
  kind: "whatsapp" | "phone" | "email";
  href: string;
  className?: string;
  children: ReactNode;
};

/** A WhatsApp, tel: or mailto: link straight to AIMS. WhatsApp opens in a new tab or the app. */
export function ContactLink({ kind, href, className, children }: Props) {
  return (
    <a
      href={href}
      target={kind === "whatsapp" ? "_blank" : undefined}
      rel={kind === "whatsapp" ? "noopener noreferrer" : undefined}
      className={className}
    >
      {children}
    </a>
  );
}

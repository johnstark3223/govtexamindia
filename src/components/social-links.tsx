import { Facebook, Instagram, MessageCircle, Send, Youtube } from "lucide-react";
import type { ReactNode } from "react";

// Placeholder handles: swap in the real profile links.
export const WHATSAPP_URL = "https://whatsapp.com/channel/govtexamindia";
export const TELEGRAM_URL = "https://t.me/govtexamindia";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

const LINKS: { name: string; href: string; icon: ReactNode }[] = [
  { name: "Facebook", href: "https://facebook.com/govtexamindia", icon: <Facebook className="size-4" /> },
  { name: "Instagram", href: "https://instagram.com/govtexamindia", icon: <Instagram className="size-4" /> },
  { name: "X", href: "https://x.com/govtexamindia", icon: <XIcon className="size-3.5" /> },
  { name: "YouTube", href: "https://youtube.com/@govtexamindia", icon: <Youtube className="size-4" /> },
  { name: "WhatsApp", href: WHATSAPP_URL, icon: <MessageCircle className="size-4" /> },
  { name: "Telegram", href: TELEGRAM_URL, icon: <Send className="size-4" /> },
];

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-2">
      {LINKS.map((l) => (
        <li key={l.name}>
          <a
            href={l.href}
            target="_blank"
            rel="noreferrer"
            aria-label={l.name}
            title={l.name}
            className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {l.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

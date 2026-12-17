import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle, Send } from "lucide-react";
import { InfoPage, InfoSection } from "@/components/info-page";
import { SocialLinks, TELEGRAM_URL, WHATSAPP_URL } from "@/components/social-links";
import { pageHead } from "@/lib/seo";

// Dummy address: replace with the real one.
const EMAIL = "your-email@example.com";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "/contact",
      "Contact Us | GovtIndiaExam",
      "Contact GovtIndiaExam by email, WhatsApp or Telegram for corrections, questions or suggestions about government exam updates.",
    ),
  component: ContactPage,
});

const CARD =
  "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl border border-border bg-background p-4 no-underline! transition-colors hover:border-primary";

function ContactPage() {
  return (
    <InfoPage
      title="Contact Us"
      intro="Found a wrong date, or have a question or suggestion? Write to us."
    >
      <ul className="grid gap-3 sm:grid-cols-3">
        {[
          { name: "Email", value: EMAIL, href: `mailto:${EMAIL}`, icon: <Mail className="size-5" /> },
          {
            name: "WhatsApp",
            value: "Join our channel",
            href: WHATSAPP_URL,
            icon: <MessageCircle className="size-5" />,
          },
          {
            name: "Telegram",
            value: "Join our channel",
            href: TELEGRAM_URL,
            icon: <Send className="size-5" />,
          },
        ].map((c) => (
          <li key={c.name}>
            <a href={c.href} target="_blank" rel="noreferrer" className={CARD}>
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
                {c.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-muted-foreground">{c.name}</span>
                <span className="block truncate text-sm font-semibold text-foreground">
                  {c.value}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <InfoSection heading="Follow us">
        <SocialLinks />
      </InfoSection>
    </InfoPage>
  );
}

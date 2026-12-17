import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand, NAV } from "@/components/site-header";
import { SocialLinks, WHATSAPP_URL } from "@/components/social-links";

const PAGES = [
  ...NAV,
  { to: "/disclaimer", label: "Disclaimer" },
  { to: "/privacy-policy", label: "Privacy Policy" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-card">
      <div className="w-full px-4 py-10 sm:px-6 lg:px-10">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto]">
          <div className="space-y-3">
            <Brand />
            <p className="max-w-sm text-sm text-muted-foreground">
              Forms, admit cards, answer keys and results in one place.
            </p>
          </div>
          <nav aria-label="Pages">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {PAGES.map((p) => (
                <li key={p.to}>
                  <Link
                    to={p.to}
                    className="font-medium text-muted-foreground transition-colors hover:text-primary"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-3">
            <Button asChild variant="outline">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <MessageCircle className="size-4" />
                Join on WhatsApp
              </a>
            </Button>
            <SocialLinks />
          </div>
        </div>
        <p className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground">
          © 2026 GovtIndiaExam. Not a government website.
        </p>
      </div>
    </footer>
  );
}

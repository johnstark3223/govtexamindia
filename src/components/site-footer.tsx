import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "@/components/site-header";
import { SocialLinks, WHATSAPP_URL } from "@/components/social-links";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <Brand />
            <p className="text-sm text-muted-foreground">
              Forms, admit cards, answer keys and results in one place.
            </p>
          </div>
          <div className="space-y-3 md:text-right">
            <Button asChild variant="outline">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <MessageCircle className="size-4" />
                Join on WhatsApp
              </a>
            </Button>
            <div className="md:flex md:justify-end">
              <SocialLinks />
            </div>
          </div>
        </div>
        <p className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground">
          © 2026 GovtExamIndia
        </p>
      </div>
    </footer>
  );
}

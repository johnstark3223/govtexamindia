import {
  FileImage,
  FileSpreadsheet,
  Files,
  ImageDown,
  MessageCircle,
  Minimize2,
  Scaling,
  Send,
} from "lucide-react";
import type { ReactNode } from "react";
import { TELEGRAM_URL, WHATSAPP_URL } from "@/components/social-links";

// Free outside tools people need while filling forms. Open in a new tab.
const TOOLS: { name: string; href: string; icon: ReactNode }[] = [
  {
    name: "PDF to Excel",
    href: "https://www.ilovepdf.com/pdf_to_excel",
    icon: <FileSpreadsheet className="size-4" />,
  },
  {
    name: "Image Compressor",
    href: "https://www.iloveimg.com/compress-image",
    icon: <ImageDown className="size-4" />,
  },
  {
    name: "Photo & Signature Resize",
    href: "https://www.iloveimg.com/resize-image",
    icon: <Scaling className="size-4" />,
  },
  {
    name: "JPG to PDF",
    href: "https://www.ilovepdf.com/jpg_to_pdf",
    icon: <FileImage className="size-4" />,
  },
  {
    name: "Compress PDF",
    href: "https://www.ilovepdf.com/compress_pdf",
    icon: <Minimize2 className="size-4" />,
  },
  {
    name: "Merge PDF",
    href: "https://www.ilovepdf.com/merge_pdf",
    icon: <Files className="size-4" />,
  },
];

const JOIN =
  "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function QuickLinks() {
  return (
    <section
      aria-label="Join and free tools"
      className="grid gap-4 rounded-2xl border border-border bg-card p-4 shadow-card lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-6"
    >
      <div className="grid grid-cols-2 gap-2 lg:flex">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className={`${JOIN} bg-success text-primary-foreground hover:bg-success/90`}
        >
          <MessageCircle className="size-4 shrink-0" />
          Join WhatsApp
        </a>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className={`${JOIN} bg-primary text-primary-foreground hover:bg-primary/90`}
        >
          <Send className="size-4 shrink-0" />
          Join Telegram
        </a>
      </div>
      <div className="min-w-0 lg:border-l lg:border-border lg:pl-6">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Free tools
        </h2>
        <ul className="mt-2 flex flex-wrap gap-2">
          {TOOLS.map((t) => (
            <li key={t.name}>
              <a
                href={t.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span className="text-primary">{t.icon}</span>
                {t.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

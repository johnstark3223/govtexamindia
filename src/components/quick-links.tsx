import {
  ArrowUpRight,
  BellRing,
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
import alerts from "@/assets/exam-alerts.webp.asset.json";
import { TELEGRAM_URL, WHATSAPP_URL } from "@/components/social-links";

// Free outside tools people need while filling forms. Open in a new tab.
const TOOLS: { name: string; use: string; href: string; icon: ReactNode }[] = [
  {
    name: "Photo & Signature Resize",
    use: "Fit the form's size",
    href: "https://www.iloveimg.com/resize-image",
    icon: <Scaling className="size-5" />,
  },
  {
    name: "Image Compressor",
    use: "Bring photos under the KB limit",
    href: "https://www.iloveimg.com/compress-image",
    icon: <ImageDown className="size-5" />,
  },
  {
    name: "JPG to PDF",
    use: "Turn scans into one PDF",
    href: "https://www.ilovepdf.com/jpg_to_pdf",
    icon: <FileImage className="size-5" />,
  },
  {
    name: "Compress PDF",
    use: "Make certificates smaller",
    href: "https://www.ilovepdf.com/compress_pdf",
    icon: <Minimize2 className="size-5" />,
  },
  {
    name: "Merge PDF",
    use: "Join documents together",
    href: "https://www.ilovepdf.com/merge_pdf",
    icon: <Files className="size-5" />,
  },
  {
    name: "PDF to Excel",
    use: "Open result lists as a sheet",
    href: "https://www.ilovepdf.com/pdf_to_excel",
    icon: <FileSpreadsheet className="size-5" />,
  },
];

const JOIN =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold shadow-card transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function AlertsBanner() {
  return (
    <section
      aria-label="Exam alerts"
      className="hero-surface grid items-center gap-6 overflow-hidden rounded-2xl border border-border p-6 shadow-card sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] lg:px-12"
    >
      <div className="min-w-0">
        <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">
          <BellRing className="size-3.5" />
          Free exam alerts
        </p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
          Never miss a government exam date <span className="text-primary">again.</span>
        </h2>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
          New forms, admit cards, answer keys and results reach your phone the day they come out.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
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
      </div>
      <img
        src={alerts.url}
        alt=""
        width={960}
        height={720}
        fetchPriority="high"
        className="mx-auto h-auto w-56 rounded-2xl sm:w-64 md:w-72 lg:w-80"
      />
    </section>
  );
}

export function FreeTools() {
  return (
    <section aria-labelledby="free-tools-title">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="free-tools-title" className="text-lg font-bold tracking-tight text-foreground">
          Free tools for filling forms
        </h2>
        <p className="hidden text-sm text-muted-foreground sm:block">Open in a new tab</p>
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {TOOLS.map((t) => (
          <li key={t.name}>
            <a
              href={t.href}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col rounded-xl border border-border bg-card p-4 shadow-card transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
                  {t.icon}
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary" />
              </span>
              <span className="mt-3 text-sm font-semibold leading-snug text-foreground">
                {t.name}
              </span>
              <span className="mt-0.5 text-xs text-muted-foreground">{t.use}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Badge, Place, SECTIONS } from "@/components/exam-board";
import { SiteFooter } from "@/components/site-footer";
import { StateMap } from "@/components/state-map";
import { useToday } from "@/hooks/use-today";
import { findRow, isSectionId, type SectionId } from "@/lib/exam-rows";

const SITE_URL = "https://govtexamindia.lovable.app";

// Search-friendly name of each section, used in the page title.
const SECTION_NAME: Record<SectionId, string> = {
  forms: "Online Form",
  admit: "Admit Card",
  key: "Answer Key",
  result: "Result",
};

// One detail page shared by Online Forms, Admit Card, Answer Key and Result.
export const Route = createFileRoute("/exam/$section/$id")({
  // Sample records: kept out of the sitemap until real exam data replaces them.
  staticData: { sitemap: false },
  loader: ({ params }) => {
    const section = params.section;
    const row = isSectionId(section) ? findRow(section, params.id, null) : null;
    if (!row || !isSectionId(section)) throw notFound();
    return { title: row.title, org: row.org, post: row.post, kind: SECTION_NAME[section] };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "GovtIndiaExam" }, { name: "robots", content: "noindex" }] };
    }
    const name = `${loaderData.title} ${loaderData.kind}`;
    const title = `${name} | GovtIndiaExam`;
    const description = `${name}: ${loaderData.org}, ${loaderData.post}. Important dates and details.`;
    const url = `${SITE_URL}/exam/${params.section}/${params.id}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ExamPage,
  notFoundComponent: Missing,
  errorComponent: Failed,
});

function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <main className="page-enter w-full flex-1 px-4 pt-6 sm:px-6 sm:pt-8 lg:px-10">{children}</main>
      <SiteFooter />
    </>
  );
}

function Missing() {
  return (
    <Shell>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">Not found</h1>
      <Link to="/" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
        Back to home
      </Link>
    </Shell>
  );
}

function Failed({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <Shell>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">This page didn't load</h1>
      <Link to="/" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
        Back to home
      </Link>
    </Shell>
  );
}

function ExamPage() {
  const { section, id } = Route.useParams();
  const today = useToday();
  const row = isSectionId(section) ? findRow(section, id, today) : null;
  if (!row || !isSectionId(section)) return <Missing />;
  const label = SECTIONS.find((s) => s.id === section)?.label ?? "";

  return (
    <Shell>
      <Link
        to="/"
        search={section === "forms" ? {} : { tab: section }}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
      >
        <ArrowLeft className="size-4" />
        Back to {label}
      </Link>

      <div className="mt-5 rounded-2xl border border-border bg-card p-5 shadow-card sm:p-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="grid min-w-0 gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-start">
            <StateMap scope={row.scope} state={row.state} className="size-16 p-2.5" />
            <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">{label}</p>
            <h1 className="mt-2 text-2xl font-bold leading-snug tracking-tight text-foreground sm:text-3xl">
              {row.title}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground sm:text-base">{row.org}</p>
            <div className="mt-3">
              <Place row={row} />
            </div>
          </div>
          </div>
          <Badge badge={row.badge} />
        </div>

        <dl className="mt-6 grid gap-3 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {row.details.map((d) => (
            <div key={d.label} className="rounded-xl border border-border bg-background px-4 py-3">
              <dt className="text-xs text-muted-foreground">{d.label}</dt>
              <dd className="mt-1 text-base font-semibold text-foreground">{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Shell>
  );
}

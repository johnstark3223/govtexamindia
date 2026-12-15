import { createFileRoute } from "@tanstack/react-router";
import { ExamBoard, type ScopeFilter, type ViewMode } from "@/components/exam-board";
import { QuickLinks } from "@/components/quick-links";
import { SiteFooter } from "@/components/site-footer";
import type { SectionId } from "@/lib/exam-rows";
import { isQualLevel, type QualLevel } from "@/lib/qualification";

type HomeSearch = { tab?: SectionId; scope?: ScopeFilter; view?: ViewMode; qual?: QualLevel };

const TABS: readonly string[] = ["admit", "key", "result"];
const SCOPES: readonly string[] = ["central", "state"];

export const Route = createFileRoute("/")({
  // Defaults (forms / all / cards) stay out of the URL.
  validateSearch: (search: Record<string, unknown>): HomeSearch => {
    const out: HomeSearch = {};
    const tab = search["tab"];
    const scope = search["scope"];
    if (typeof tab === "string" && TABS.includes(tab)) out.tab = tab as SectionId;
    if (typeof scope === "string" && SCOPES.includes(scope)) out.scope = scope as ScopeFilter;
    if (search["view"] === "list") out.view = "list";
    const qual = search["qual"];
    if (isQualLevel(qual)) out.qual = qual;
    return out;
  },
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Sarkari Result, Admit Card, Answer Key | GovtIndiaExam" },
      {
        name: "description",
        content:
          "Sarkari result, latest govt job online forms, admit cards and answer keys for central and state government exams in India: SSC, UPSC, Railway, Bank and Police.",
      },
      { property: "og:title", content: "GovtIndiaExam: Govt Exam Forms, Admit Cards, Answer Keys & Results" },
      {
        property: "og:description",
        content:
          "Sarkari result, latest govt job online forms, admit cards and answer keys for central and state government exams in India: SSC, UPSC, Railway, Bank and Police.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://govtexamindia.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://govtexamindia.lovable.app/" }],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const section: SectionId = search.tab ?? "forms";
  const scope: ScopeFilter = search.scope ?? "all";
  const view: ViewMode = search.view ?? "cards";
  const qual: QualLevel | null = search.qual ?? null;

  function go(next: {
    section: SectionId;
    scope: ScopeFilter;
    view: ViewMode;
    qual: QualLevel | null;
  }) {
    const clean: HomeSearch = {};
    if (next.section !== "forms") clean.tab = next.section;
    if (next.scope !== "all") clean.scope = next.scope;
    if (next.view !== "cards") clean.view = next.view;
    if (next.qual) clean.qual = next.qual;
    void navigate({ to: ".", search: clean, replace: true, resetScroll: false });
  }

  return (
    <>
      <main className="page-enter w-full flex-1 px-4 pt-8 sm:px-6 sm:pt-10 lg:px-10">
        <QuickLinks />
        <h1 className="mt-8 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Sarkari Result &amp; Government Exam Updates
        </h1>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">
          Latest govt job online forms, admit cards, answer keys and results. Central and state.
        </p>
        <div className="mt-6">
          <ExamBoard
            section={section}
            scope={scope}
            view={view}
            qual={qual}
            onSection={(s) => go({ section: s, scope, view, qual })}
            onScope={(s) => go({ section, scope: s, view, qual })}
            onView={(v) => go({ section, scope, view: v, qual })}
            onQual={(q) => go({ section, scope, view, qual: q })}
          />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

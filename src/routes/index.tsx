import { createFileRoute } from "@tanstack/react-router";
import { ExamBoard, type ScopeFilter, type ViewMode } from "@/components/exam-board";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { SectionId } from "@/lib/exam-rows";

type HomeSearch = { tab?: SectionId; scope?: ScopeFilter; view?: ViewMode };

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
    return out;
  },
  head: () => ({
    meta: [
      { title: "GovtExamIndia | Govt exam forms, admit cards, answer keys & results" },
      {
        name: "description",
        content:
          "Latest central and state government exam online forms, admit cards, answer keys and results.",
      },
      { property: "og:title", content: "GovtExamIndia" },
      {
        property: "og:description",
        content:
          "Latest central and state government exam online forms, admit cards, answer keys and results.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const section: SectionId = search.tab ?? "forms";
  const scope: ScopeFilter = search.scope ?? "all";
  const view: ViewMode = search.view ?? "cards";

  function go(next: { section: SectionId; scope: ScopeFilter; view: ViewMode }) {
    const clean: HomeSearch = {};
    if (next.section !== "forms") clean.tab = next.section;
    if (next.scope !== "all") clean.scope = next.scope;
    if (next.view !== "cards") clean.view = next.view;
    void navigate({ to: ".", search: clean, replace: true, resetScroll: false });
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 sm:px-6 sm:pt-12">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Government exam updates
        </h1>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">
          Central and state, updated daily.
        </p>
        <div className="mt-6">
          <ExamBoard
            section={section}
            scope={scope}
            view={view}
            onSection={(s) => go({ section: s, scope, view })}
            onScope={(s) => go({ section, scope: s, view })}
            onView={(v) => go({ section, scope, view: v })}
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ExamBoard, type ScopeFilter, type ViewMode } from "@/components/exam-board";
import { QualificationFinder } from "@/components/qualification-finder";
import { AlertsBanner, FreeTools } from "@/components/quick-links";
import { SiteFooter } from "@/components/site-footer";
import type { SectionId } from "@/lib/exam-rows";
import { isDegreeOf, isQualLevel, type QualLevel, type Stream } from "@/lib/qualification";

type HomeSearch = {
  tab?: SectionId;
  scope?: ScopeFilter;
  view?: ViewMode;
  qual?: QualLevel;
  deg?: Stream;
};

type HomeState = {
  section: SectionId;
  scope: ScopeFilter;
  view: ViewMode;
  qual: QualLevel | null;
  stream: Stream | null;
};

const TABS: readonly string[] = ["admit", "key", "result"];
const SCOPES: readonly string[] = ["central", "state"];

export const Route = createFileRoute("/")({
  // Defaults (forms / all / cards / no qualification) stay out of the URL.
  validateSearch: (search: Record<string, unknown>): HomeSearch => {
    const out: HomeSearch = {};
    const tab = search["tab"];
    const scope = search["scope"];
    if (typeof tab === "string" && TABS.includes(tab)) out.tab = tab as SectionId;
    if (typeof scope === "string" && SCOPES.includes(scope)) out.scope = scope as ScopeFilter;
    if (search["view"] === "list") out.view = "list";
    const qual = search["qual"];
    if (isQualLevel(qual)) {
      out.qual = qual;
      const deg = search["deg"];
      if (isDegreeOf(qual, deg)) out.deg = deg;
    }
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
  const state: HomeState = {
    section: search.tab ?? "forms",
    scope: search.scope ?? "all",
    view: search.view ?? "cards",
    qual: search.qual ?? null,
    stream: search.deg ?? null,
  };

  function go(patch: Partial<HomeState>) {
    const next = { ...state, ...patch };
    const clean: HomeSearch = {};
    if (next.section !== "forms") clean.tab = next.section;
    if (next.scope !== "all") clean.scope = next.scope;
    if (next.view !== "cards") clean.view = next.view;
    if (next.qual) {
      clean.qual = next.qual;
      if (next.stream) clean.deg = next.stream;
    }
    void navigate({ to: ".", search: clean, replace: true, resetScroll: false });
  }

  return (
    <>
      <main className="page-enter w-full flex-1 space-y-8 px-4 pt-6 sm:px-6 sm:pt-8 lg:px-10">
        <AlertsBanner />
        <FreeTools />
        <QualificationFinder
          qual={state.qual}
          stream={state.stream}
          onChange={(qual, stream) => go({ qual, stream })}
        />
        <section aria-labelledby="updates-title">
          <div className="border-l-4 border-primary pl-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              Latest updates
            </p>
            <h1
              id="updates-title"
              className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              <span className="text-primary">Sarkari Result</span> &amp; Government Exam Updates
            </h1>
            <p className="mt-1 text-sm text-muted-foreground sm:text-base">
              Latest govt job online forms, admit cards, answer keys and results. Central and state.
            </p>
          </div>
          <div className="mt-6">
            <ExamBoard
              section={state.section}
              scope={state.scope}
              view={state.view}
              qual={state.qual}
              stream={state.stream}
              onSection={(section) => go({ section })}
              onScope={(scope) => go({ scope })}
              onView={(view) => go({ view })}
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

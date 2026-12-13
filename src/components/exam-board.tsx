import {
  CalendarDays,
  ChevronRight,
  FileText,
  IdCard,
  KeyRound,
  LayoutGrid,
  List,
  MapPin,
  Search,
  Trophy,
} from "lucide-react";
import { useMemo, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useToday } from "@/hooks/use-today";
import { buildRows, SECTION_COUNTS, type Row, type SectionId, type Tone } from "@/lib/exam-rows";
import { cn } from "@/lib/utils";

export type ScopeFilter = "all" | "central" | "state";
export type ViewMode = "cards" | "list";

export const SECTIONS: { id: SectionId; label: string; icon: ReactNode }[] = [
  { id: "forms", label: "Online Forms", icon: <FileText className="size-4" /> },
  { id: "admit", label: "Admit Card", icon: <IdCard className="size-4" /> },
  { id: "key", label: "Answer Key", icon: <KeyRound className="size-4" /> },
  { id: "result", label: "Result", icon: <Trophy className="size-4" /> },
];

const SCOPES: { id: ScopeFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "central", label: "Central" },
  { id: "state", label: "State" },
];

const TONE: Record<Tone, string> = {
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  info: "bg-accent text-primary",
  muted: "bg-muted text-muted-foreground",
};

function Badge({ badge }: { badge: Row["badge"] }) {
  if (!badge) return null;
  return (
    <span
      className={cn(
        "shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold",
        TONE[badge.tone],
      )}
    >
      {badge.label}
    </span>
  );
}

function Place({ row }: { row: Row }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-1 text-xs font-medium text-muted-foreground">
      <MapPin className="size-3.5 shrink-0" />
      <span className="truncate">
        {row.scope === "central" ? "Central" : "State"} · {row.state}
      </span>
    </span>
  );
}

function ExamCard({ row, onOpen }: { row: Row; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex h-full w-full flex-col rounded-xl border border-border bg-card p-5 text-left shadow-card transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <div className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
        <Place row={row} />
        <Badge badge={row.badge} />
      </div>
      <h3 className="mt-3 text-base font-bold leading-snug text-foreground">{row.title}</h3>
      <p className="mt-0.5 text-sm text-muted-foreground">{row.org}</p>
      <p className="mt-3 text-sm text-foreground">
        <span className="text-muted-foreground">Post: </span>
        {row.post}
      </p>
      {row.vacancies > 0 && (
        <p className="mt-1 text-sm text-foreground">
          <span className="text-muted-foreground">Vacancies: </span>
          {row.vacancies.toLocaleString("en-IN")}
        </p>
      )}
      <dl className="grid w-full grid-cols-2 gap-3 border-t border-border pt-4 mt-4">
        {row.facts.map((f) => (
          <div key={f.label}>
            <dt className="text-xs text-muted-foreground">{f.label}</dt>
            <dd className="mt-0.5 text-sm font-semibold text-foreground">{f.value}</dd>
          </div>
        ))}
      </dl>
      <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-primary">
        View details
        <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </button>
  );
}

function ExamListRow({ row, onOpen }: { row: Row; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-4 py-4 text-left transition-colors hover:bg-accent/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring md:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)_auto_auto] md:px-5"
    >
      <div className="min-w-0">
        <h3 className="truncate text-sm font-bold text-foreground">{row.title}</h3>
        <p className="truncate text-sm text-muted-foreground">
          {row.post}
          {row.vacancies > 0 && ` · ${row.vacancies.toLocaleString("en-IN")} vacancies`}
        </p>
        <div className="mt-1">
          <Place row={row} />
        </div>
      </div>
      <div className="col-span-2 row-start-2 flex flex-wrap gap-x-5 gap-y-1 text-sm md:col-span-1 md:row-start-auto">
        {row.facts.map((f) => (
          <span key={f.label} className="inline-flex items-center gap-1.5 text-foreground">
            <CalendarDays className="size-3.5 text-muted-foreground" />
            <span className="text-muted-foreground">{f.label}:</span>
            <span className="font-semibold">{f.value}</span>
          </span>
        ))}
      </div>
      <div className="col-start-2 row-start-1 md:col-start-auto md:row-start-auto">
        <Badge badge={row.badge} />
      </div>
      <ChevronRight className="hidden size-4 text-muted-foreground md:block" />
    </button>
  );
}

export function ExamBoard({
  section,
  scope,
  view,
  onSection,
  onScope,
  onView,
}: {
  section: SectionId;
  scope: ScopeFilter;
  view: ViewMode;
  onSection: (s: SectionId) => void;
  onScope: (s: ScopeFilter) => void;
  onView: (v: ViewMode) => void;
}) {
  const today = useToday();
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const rows = useMemo(() => buildRows(section, today), [section, today]);
  const q = query.trim().toLowerCase();
  const visible = rows.filter(
    (r) =>
      (scope === "all" || r.scope === scope) &&
      (q === "" || `${r.title} ${r.org} ${r.post} ${r.state}`.toLowerCase().includes(q)),
  );
  const open = rows.find((r) => r.id === openId) ?? null;
  const sectionLabel = SECTIONS.find((s) => s.id === section)?.label ?? "";

  // Swipe left / right on the list moves between All, Central and State.
  function onTouchStart(e: TouchEvent) {
    const t = e.touches[0];
    touch.current = t ? { x: t.clientX, y: t.clientY } : null;
  }
  function onTouchEnd(e: TouchEvent) {
    const start = touch.current;
    const t = e.changedTouches[0];
    touch.current = null;
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const i = SCOPES.findIndex((s) => s.id === scope);
    const next = SCOPES[i + (dx < 0 ? 1 : -1)];
    if (next) onScope(next.id);
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Sections"
        className="grid grid-cols-2 gap-2 rounded-2xl border border-border bg-card p-2 shadow-card md:grid-cols-4"
      >
        {SECTIONS.map((s) => {
          const active = s.id === section;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSection(s.id)}
              className={cn(
                "flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              {s.icon}
              <span className="truncate">{s.label}</span>
              <span
                className={cn(
                  "rounded-full px-1.5 text-xs",
                  active ? "bg-primary-foreground/20" : "bg-muted",
                )}
              >
                {SECTION_COUNTS[s.id]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter by type"
          className="inline-flex self-start rounded-full border border-border bg-card p-1"
        >
          {SCOPES.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === scope}
              onClick={() => onScope(s.id)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                s.id === scope
                  ? "bg-accent text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:flex">
          <div className="relative min-w-0 sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search exam or post"
              aria-label="Search exam or post"
              className="bg-card pl-9"
            />
          </div>
          <div
            role="group"
            aria-label="View"
            className="inline-flex shrink-0 rounded-lg border border-border bg-card p-1"
          >
            {(
              [
                { id: "cards", label: "Box view", icon: <LayoutGrid className="size-4" /> },
                { id: "list", label: "List view", icon: <List className="size-4" /> },
              ] as const
            ).map((v) => (
              <button
                key={v.id}
                type="button"
                aria-label={v.label}
                title={v.label}
                aria-pressed={v.id === view}
                onClick={() => onView(v.id)}
                className={cn(
                  "flex size-8 items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  v.id === view
                    ? "bg-accent text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {v.icon}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className="mt-5 min-h-64 touch-pan-y"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        data-testid="exam-list"
      >
        {visible.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border bg-card px-4 py-12 text-center text-sm text-muted-foreground">
            Nothing found.
          </p>
        ) : view === "cards" ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((r) => (
              <li key={r.id}>
                <ExamCard row={r} onOpen={() => setOpenId(r.id)} />
              </li>
            ))}
          </ul>
        ) : (
          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-card">
            {visible.map((r) => (
              <li key={r.id}>
                <ExamListRow row={r} onOpen={() => setOpenId(r.id)} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <Sheet open={open !== null} onOpenChange={(o) => !o && setOpenId(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-md">
          {open && (
            <>
              <SheetHeader className="space-y-2 text-left">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                  {sectionLabel}
                </p>
                <SheetTitle className="text-xl leading-snug">{open.title}</SheetTitle>
                <SheetDescription>{open.org}</SheetDescription>
                <div>
                  <Badge badge={open.badge} />
                </div>
              </SheetHeader>
              <dl className="mt-6 divide-y divide-border rounded-xl border border-border">
                {open.details.map((d) => (
                  <div key={d.label} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-3 px-4 py-3">
                    <dt className="text-sm text-muted-foreground">{d.label}</dt>
                    <dd className="text-sm font-semibold text-foreground">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

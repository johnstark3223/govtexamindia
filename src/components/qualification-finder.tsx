import { Check, Sparkles } from "lucide-react";
import {
  degreeLabel,
  degreesFor,
  QUAL_LEVELS,
  qualLabel,
  type QualLevel,
  type Stream,
} from "@/lib/qualification";
import { cn } from "@/lib/utils";

const CHIP =
  "rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const CHIP_ON = "border-primary bg-primary text-primary-foreground";
const CHIP_OFF =
  "border-border bg-background text-muted-foreground hover:border-primary hover:text-primary";

function Step({ n, done, text }: { n: number; done: boolean; text: string }) {
  return (
    <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
      <span
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-full text-xs",
          done ? "bg-success text-primary-foreground" : "bg-accent text-primary",
        )}
      >
        {done ? <Check className="size-3" /> : n}
      </span>
      {text}
    </p>
  );
}

/** Asks what the visitor studied, one question at a time. No sign-in needed. */
export function QualificationFinder({
  qual,
  stream,
  onChange,
}: {
  qual: QualLevel | null;
  stream: Stream | null;
  onChange: (qual: QualLevel | null, stream: Stream | null) => void;
}) {
  const degrees = qual ? degreesFor(qual) : [];
  const second =
    qual === "phd"
      ? "Your PhD is in which subject?"
      : qual === "diploma"
        ? "Which diploma do you hold?"
        : "Which degree do you hold?";

  return (
    <section aria-labelledby="finder-title" className="smart-ring rounded-2xl p-px shadow-card">
      <div className="rounded-[calc(var(--radius)+7px)] bg-card p-5 sm:p-6">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
            <Sparkles className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              Smart match
            </p>
            <h2
              id="finder-title"
              className="mt-0.5 text-lg font-bold leading-snug tracking-tight text-foreground sm:text-xl"
            >
              Tell us what you studied. See only the exams meant for you.
            </h2>
          </div>
        </div>

        <div className="mt-5" role="group" aria-label="Your highest qualification">
          <Step n={1} done={qual !== null} text="What is your highest qualification?" />
          <div className="mt-3 flex flex-wrap gap-2">
            {QUAL_LEVELS.map((l) => {
              const on = l.id === qual;
              return (
                <button
                  key={l.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onChange(on ? null : l.id, null)}
                  className={cn(CHIP, on ? CHIP_ON : CHIP_OFF)}
                >
                  {l.label}
                </button>
              );
            })}
          </div>
        </div>

        {qual && degrees.length > 0 && (
          <div
            key={qual}
            className="page-enter mt-5 border-t border-border pt-5"
            role="group"
            aria-label="Your degree"
          >
            <Step n={2} done={stream !== null} text={second} />
            <div className="mt-3 flex flex-wrap gap-2">
              {degrees.map((d) => {
                const on = d.id === stream;
                return (
                  <button
                    key={d.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => onChange(qual, on ? null : d.id)}
                    className={cn(CHIP, on ? CHIP_ON : CHIP_OFF)}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {qual && (
          <p
            role="status"
            data-testid="finder-status"
            className="mt-5 rounded-lg bg-accent px-3 py-2 text-sm text-accent-foreground"
          >
            Matched for {qualLabel(qual)}
            {stream ? ` · ${degreeLabel(qual, stream)}` : ""}. Forms, admit cards, answer keys and
            results below now show only your exams.{" "}
            <button
              type="button"
              onClick={() => onChange(null, null)}
              className="font-semibold underline underline-offset-2"
            >
              Show all
            </button>
          </p>
        )}
      </div>
    </section>
  );
}

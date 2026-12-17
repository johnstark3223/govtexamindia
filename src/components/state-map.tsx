import type { CSSProperties } from "react";
import type { Scope } from "@/data/exams";
import { cn } from "@/lib/utils";

function mapFile(scope: Scope, state: string): string {
  if (scope === "central") return "india";
  return state
    .toLowerCase()
    .replace(/[^a-z]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Map outline used as the exam's logo: the state for state exams, India for central ones. */
export function StateMap({
  scope,
  state,
  className,
}: {
  scope: Scope;
  state: string;
  className?: string;
}) {
  const style = { "--map": `url(/maps/${mapFile(scope, state)}.svg)` } as CSSProperties;
  return (
    <span
      role="img"
      aria-label={scope === "central" ? "India map" : `${state} map`}
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent p-2",
        className,
      )}
    >
      <span className="map-mask block size-full bg-primary" style={style} />
    </span>
  );
}

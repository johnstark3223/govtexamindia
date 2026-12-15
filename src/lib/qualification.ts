export type QualLevel = "10th" | "12th" | "diploma" | "graduate" | "postgraduate" | "phd";

export const QUAL_LEVELS: { id: QualLevel; label: string }[] = [
  { id: "10th", label: "10th" },
  { id: "12th", label: "12th" },
  { id: "diploma", label: "Diploma" },
  { id: "graduate", label: "Graduation" },
  { id: "postgraduate", label: "Post Graduation" },
  { id: "phd", label: "PhD" },
];

/** Which required qualifications each level satisfies. Diploma is a branch after 10th. */
const COVERS: Record<QualLevel, readonly QualLevel[]> = {
  "10th": ["10th"],
  "12th": ["10th", "12th"],
  diploma: ["10th", "diploma"],
  graduate: ["10th", "12th", "graduate"],
  postgraduate: ["10th", "12th", "graduate", "postgraduate"],
  phd: ["10th", "12th", "graduate", "postgraduate", "phd"],
};

export function isQualLevel(value: unknown): value is QualLevel {
  return typeof value === "string" && QUAL_LEVELS.some((q) => q.id === value);
}

/** True when someone holding `have` can apply to a form that needs `required`. */
export function qualifies(have: QualLevel, required: QualLevel): boolean {
  return COVERS[have].includes(required);
}

export function qualLabel(id: QualLevel): string {
  return QUAL_LEVELS.find((q) => q.id === id)?.label ?? id;
}

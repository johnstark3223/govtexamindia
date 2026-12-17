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

export type Stream =
  | "arts"
  | "science"
  | "commerce"
  | "engineering"
  | "education"
  | "law"
  | "management"
  | "other";

type Degree = { id: Stream; label: string };

/** Follow-up question for levels where the degree matters. 10th and 12th have none. */
const DEGREES: Partial<Record<QualLevel, Degree[]>> = {
  diploma: [
    { id: "engineering", label: "Engineering / Polytechnic" },
    { id: "education", label: "D.El.Ed" },
    { id: "other", label: "Other diploma" },
  ],
  graduate: [
    { id: "arts", label: "B.A." },
    { id: "science", label: "B.Sc" },
    { id: "commerce", label: "B.Com" },
    { id: "engineering", label: "B.Tech / B.E." },
    { id: "education", label: "B.Ed" },
    { id: "law", label: "LLB" },
    { id: "other", label: "Other degree" },
  ],
  postgraduate: [
    { id: "arts", label: "M.A." },
    { id: "science", label: "M.Sc" },
    { id: "commerce", label: "M.Com" },
    { id: "engineering", label: "M.Tech / M.E." },
    { id: "education", label: "M.Ed" },
    { id: "management", label: "MBA" },
    { id: "other", label: "Other degree" },
  ],
  phd: [
    { id: "arts", label: "Arts" },
    { id: "science", label: "Science" },
    { id: "commerce", label: "Commerce" },
    { id: "engineering", label: "Engineering" },
    { id: "education", label: "Education" },
    { id: "other", label: "Other subject" },
  ],
};

export function degreesFor(level: QualLevel): Degree[] {
  return DEGREES[level] ?? [];
}

export function isDegreeOf(level: QualLevel, value: unknown): value is Stream {
  return degreesFor(level).some((d) => d.id === value);
}

export function degreeLabel(level: QualLevel, stream: Stream): string {
  return degreesFor(level).find((d) => d.id === stream)?.label ?? stream;
}

/**
 * True when the exam is open to this person. The level must be enough; the degree
 * only matters once the person has named one and the exam asks for particular streams.
 */
export function matchesExam(
  have: QualLevel,
  stream: Stream | null,
  exam: { minQualification: QualLevel; streams?: readonly Stream[] },
): boolean {
  if (!qualifies(have, exam.minQualification)) return false;
  if (!stream || !exam.streams) return true;
  return exam.streams.includes(stream);
}

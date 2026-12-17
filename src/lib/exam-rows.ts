import { admitCards, answerKeys, forms, results, type Scope } from "@/data/exams";
import { daysLeft, formatDate } from "@/lib/dates";
import type { QualLevel, Stream } from "@/lib/qualification";

export type SectionId = "forms" | "admit" | "key" | "result";
export type Tone = "success" | "warning" | "info" | "muted";
export type Fact = { label: string; value: string };

export type Row = {
  id: string;
  title: string;
  org: string;
  post: string;
  scope: Scope;
  state: string;
  /** 0 when the exam has no vacancy count (e.g. eligibility tests). */
  vacancies: number;
  /** The two dates shown on the card and in the list. */
  facts: [Fact, Fact];
  badge: { label: string; tone: Tone } | null;
  /** Lowest qualification the exam is open to. */
  minQualification: QualLevel;
  /** Set only when the exam needs a degree in particular streams. */
  streams?: Stream[];
  /** Everything shown on the detail page. */
  details: Fact[];
};

export const SECTION_COUNTS: Record<SectionId, number> = {
  forms: forms.length,
  admit: admitCards.length,
  key: answerKeys.length,
  result: results.length,
};

function vacancyText(n: number): string {
  return n > 0 ? n.toLocaleString("en-IN") : "Not applicable";
}

function closingBadge(lastDate: string, today: Date | null): Row["badge"] {
  if (!today) return null;
  const left = daysLeft(lastDate, today);
  if (left < 0) return { label: "Closed", tone: "muted" };
  if (left === 0) return { label: "Last day", tone: "warning" };
  if (left === 1) return { label: "1 day left", tone: "warning" };
  return { label: `${left} days left`, tone: left <= 7 ? "warning" : "success" };
}

export function buildRows(section: SectionId, today: Date | null): Row[] {
  switch (section) {
    case "forms":
      return forms.map((f) => {
        const facts: [Fact, Fact] = [
          { label: "Start date", value: formatDate(f.startDate) },
          { label: "Last date", value: formatDate(f.lastDate) },
        ];
        return {
          ...f,
          facts,
          badge: closingBadge(f.lastDate, today),
          details: [
            { label: "Post", value: f.post },
            { label: "Vacancies", value: vacancyText(f.vacancies) },
            { label: "Location", value: f.state },
            ...facts,
            { label: "Qualification", value: f.qualification },
            { label: "Age limit", value: f.ageLimit },
            { label: "Application fee", value: f.fee },
          ],
        };
      });
    case "admit":
      return admitCards.map((a) => {
        const facts: [Fact, Fact] = [
          { label: "Available from", value: formatDate(a.availableFrom) },
          { label: "Exam date", value: formatDate(a.examDate) },
        ];
        const cardOut = a.stage === "admit-card";
        return {
          ...a,
          facts,
          badge: cardOut
            ? { label: "Admit card available", tone: "success" as const }
            : { label: "Exam city only", tone: "info" as const },
          details: [
            { label: "Post", value: a.post },
            { label: "Vacancies", value: vacancyText(a.vacancies) },
            { label: "Location", value: a.state },
            ...facts,
            {
              label: "Status",
              value: cardOut ? "Admit card available" : "Exam city slip only, admit card awaited",
            },
          ],
        };
      });
    case "key":
      return answerKeys.map((k) => {
        const facts: [Fact, Fact] = [
          { label: "Released on", value: formatDate(k.releasedOn) },
          { label: "Exam date", value: formatDate(k.examDate) },
        ];
        return {
          ...k,
          facts,
          badge: {
            label: `${k.keyType} key`,
            tone: k.keyType === "Final" ? ("success" as const) : ("info" as const),
          },
          details: [
            { label: "Post", value: k.post },
            { label: "Location", value: k.state },
            ...facts,
            { label: "Answer key", value: k.keyType },
            ...(k.objectionTill
              ? [{ label: "Objections till", value: formatDate(k.objectionTill) }]
              : []),
          ],
        };
      });
    case "result":
      return results.map((r) => {
        const facts: [Fact, Fact] = [
          { label: "Result date", value: formatDate(r.declaredOn) },
          { label: "Exam date", value: formatDate(r.examDate) },
        ];
        return {
          ...r,
          facts,
          badge: { label: `${r.stage} result`, tone: "success" as const },
          details: [
            { label: "Post", value: r.post },
            { label: "Vacancies", value: vacancyText(r.vacancies) },
            { label: "Location", value: r.state },
            ...facts,
            { label: "Stage", value: r.stage },
          ],
        };
      });
  }
}

const SECTION_IDS: readonly SectionId[] = ["forms", "admit", "key", "result"];

export function isSectionId(value: string): value is SectionId {
  return (SECTION_IDS as readonly string[]).includes(value);
}

export function findRow(section: SectionId, id: string, today: Date | null): Row | null {
  return buildRows(section, today).find((r) => r.id === id) ?? null;
}

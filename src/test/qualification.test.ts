import { describe, expect, it } from "vitest";
import { buildRows } from "@/lib/exam-rows";
import { matchesExam, qualifies } from "@/lib/qualification";

describe("qualifies", () => {
  it("lets a higher qualification apply to forms that need a lower one", () => {
    expect(qualifies("graduate", "12th")).toBe(true);
    expect(qualifies("phd", "postgraduate")).toBe(true);
    expect(qualifies("12th", "10th")).toBe(true);
  });

  it("hides forms that need more than the person has", () => {
    expect(qualifies("10th", "12th")).toBe(false);
    expect(qualifies("12th", "graduate")).toBe(false);
    expect(qualifies("graduate", "postgraduate")).toBe(false);
  });

  it("treats diploma as a branch after 10th", () => {
    expect(qualifies("diploma", "10th")).toBe(true);
    expect(qualifies("diploma", "diploma")).toBe(true);
    expect(qualifies("diploma", "graduate")).toBe(false);
    expect(qualifies("graduate", "diploma")).toBe(false);
  });

  it("every exam in all four sections carries a required qualification", () => {
    for (const section of ["forms", "admit", "key", "result"] as const) {
      expect(buildRows(section, null).every((r) => r.minQualification !== undefined)).toBe(true);
    }
  });
});

describe("matchesExam", () => {
  const teacher = { minQualification: "graduate", streams: ["education"] } as const;
  const clerk = { minQualification: "graduate" } as const;

  it("ignores the degree until the person names one", () => {
    expect(matchesExam("graduate", null, teacher)).toBe(true);
  });

  it("hides an exam that needs another degree", () => {
    expect(matchesExam("graduate", "arts", teacher)).toBe(false);
    expect(matchesExam("graduate", "education", teacher)).toBe(true);
  });

  it("shows exams open to any degree whatever the person holds", () => {
    expect(matchesExam("graduate", "science", clerk)).toBe(true);
    expect(matchesExam("postgraduate", "management", clerk)).toBe(true);
  });

  it("still needs a high enough qualification", () => {
    expect(matchesExam("12th", null, clerk)).toBe(false);
  });
});

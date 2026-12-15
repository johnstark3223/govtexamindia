import { describe, expect, it } from "vitest";
import { buildRows } from "@/lib/exam-rows";
import { qualifies } from "@/lib/qualification";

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

  it("every online form carries a required qualification", () => {
    expect(buildRows("forms", null).every((r) => r.minQualification !== undefined)).toBe(true);
  });
});

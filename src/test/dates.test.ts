import { describe, expect, it } from "vitest";
import { daysLeft, formatDate } from "@/lib/dates";

describe("daysLeft", () => {
  const today = new Date(2026, 11, 13, 22, 1);

  it("counts remaining days up to the last date", () => {
    expect(daysLeft("2026-12-24", today)).toBe(11);
  });

  it("is 0 on the last date and negative once it has passed", () => {
    expect(daysLeft("2026-12-13", today)).toBe(0);
    expect(daysLeft("2026-12-10", today)).toBe(-3);
  });

  it("counts across a year end", () => {
    expect(daysLeft("2027-01-10", today)).toBe(28);
  });
});

describe("formatDate", () => {
  it("shows day, short month and year", () => {
    expect(formatDate("2027-01-05")).toBe("5 Jan 2027");
  });
});

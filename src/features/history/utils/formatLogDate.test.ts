import { describe, expect, test } from "vitest";
import { formatLogDate } from "./formatLogDate";

describe("formatLogDate", () => {
  test("shows day and short month", () => {
    expect(formatLogDate("2026-11-18")).toBe("18 Nov");
  });

  test("has no leading zero in the day", () => {
    expect(formatLogDate("2026-01-05")).toBe("5 Jan");
  });
});

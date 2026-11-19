import { describe, expect, test } from "vitest";
import { insertAt } from "./insertAt";

describe("insertAt", () => {
  test("puts the item at the index", () => {
    expect(insertAt(["Squat", "Row"], 1, "Bench press")).toEqual([
      "Squat",
      "Bench press",
      "Row",
    ]);
  });
});

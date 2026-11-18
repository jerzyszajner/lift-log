import { describe, expect, test } from "vitest";
import { removeAt } from "./removeAt";

describe("removeAt", () => {
  test("removes only the item at the index", () => {
    expect(removeAt(["Squat", "Bench press", "Row"], 1)).toEqual([
      "Squat",
      "Row",
    ]);
  });
});

import { describe, expect, test } from "vitest";
import { countSets } from "./countSets";

describe("countSets", () => {
  test("adds up the sets of all exercises", () => {
    const exercises = [
      { name: "Bench press", sets: [{ reps: 10, weight: 60 }] },
      {
        name: "Biceps curl",
        sets: [
          { reps: 12, weight: 12.5 },
          { reps: 10, weight: 12.5 },
        ],
      },
    ];

    expect(countSets(exercises)).toBe(3);
  });

  test("returns 0 when there are no exercises", () => {
    expect(countSets([])).toBe(0);
  });
});

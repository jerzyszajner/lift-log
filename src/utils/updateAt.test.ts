import { describe, expect, test } from "vitest";
import { updateAt } from "./updateAt";

describe("updateAt", () => {
  test("changes only the item at the index", () => {
    const sets = [
      { reps: 8, weight: 60 },
      { reps: 8, weight: 60 },
    ];

    expect(updateAt(sets, 1, { reps: 10 })).toEqual([
      { reps: 8, weight: 60 },
      { reps: 10, weight: 60 },
    ]);
  });

  test("keeps fields that are not changed", () => {
    const sets = [{ reps: 8, weight: 60, done: true }];

    expect(updateAt(sets, 0, { weight: 62.5 })).toEqual([
      { reps: 8, weight: 62.5, done: true },
    ]);
  });
});

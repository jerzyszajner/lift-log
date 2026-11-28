import { describe, expect, test } from "vitest";
import { defaultSet } from "@/features/days/schemas/daysSchemas";
import { createWorkoutExercise } from "./createWorkoutExercise";

describe("createWorkoutExercise", () => {
  test("creates an empty exercise with one default set", () => {
    expect(createWorkoutExercise()).toEqual({
      id: expect.any(String),
      name: "",
      sets: [{ ...defaultSet, done: false }],
    });
  });

  test("gives every new exercise its own id", () => {
    expect(createWorkoutExercise().id).not.toBe(createWorkoutExercise().id);
  });
});

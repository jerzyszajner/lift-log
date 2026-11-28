import { describe, expect, test } from "vitest";
import { getExerciseErrors } from "./getExerciseErrors";
import type { WorkoutExercise } from "@/features/workout/schemas/workoutSchemas";

const bench: WorkoutExercise = {
  id: "1",
  name: "Bench press",
  sets: [{ reps: 10, weight: 60, done: false }],
};

describe("getExerciseErrors", () => {
  test("returns null when every exercise is valid", () => {
    expect(getExerciseErrors([bench])).toBeNull();
  });

  test("returns the name error of the matching exercise", () => {
    const unnamed = { ...bench, id: "2", name: "  " };

    expect(getExerciseErrors([bench, unnamed])).toEqual([
      { sets: [undefined] },
      { name: "Enter an exercise name", sets: [undefined] },
    ]);
  });

  test("returns the error of the matching set", () => {
    const noReps: WorkoutExercise = {
      ...bench,
      sets: [
        { reps: 10, weight: 60, done: false },
        { reps: 0, weight: 60, done: false },
      ],
    };

    expect(getExerciseErrors([noReps])).toEqual([
      { sets: [undefined, "Reps must be at least 1"] },
    ]);
  });
});

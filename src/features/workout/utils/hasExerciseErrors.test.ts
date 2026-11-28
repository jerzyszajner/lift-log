import { describe, expect, test } from "vitest";
import { hasExerciseErrors } from "./hasExerciseErrors";
import type { WorkoutExercise } from "@/features/workout/schemas/workoutSchemas";

const exercise: WorkoutExercise = {
  id: "1",
  name: "Squat",
  sets: [{ reps: 5, weight: 100, done: false }],
};

describe("hasExerciseErrors", () => {
  test("is false for a valid exercise", () => {
    expect(hasExerciseErrors(exercise)).toBe(false);
  });

  test("is true when the name is empty", () => {
    expect(hasExerciseErrors({ ...exercise, name: "" })).toBe(true);
  });
});

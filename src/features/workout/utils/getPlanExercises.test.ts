import { describe, expect, test } from "vitest";
import { getPlanExercises } from "./getPlanExercises";
import type { WorkoutExercise } from "@/features/workout/schemas/workoutSchemas";

describe("getPlanExercises", () => {
  test("keeps every exercise and set without id and done", () => {
    const workout: WorkoutExercise[] = [
      {
        id: "1",
        name: "Bench press",
        sets: [
          { reps: 10, weight: 62.5, done: true },
          { reps: 8, weight: 65, done: false },
        ],
      },
      { id: "2", name: "Curls", sets: [{ reps: 12, weight: 10, done: false }] },
    ];

    expect(getPlanExercises(workout)).toEqual([
      {
        name: "Bench press",
        sets: [
          { reps: 10, weight: 62.5 },
          { reps: 8, weight: 65 },
        ],
      },
      { name: "Curls", sets: [{ reps: 12, weight: 10 }] },
    ]);
  });

  test("trims spaces around a name", () => {
    const workout: WorkoutExercise[] = [
      {
        id: "1",
        name: "  Squat ",
        sets: [{ reps: 5, weight: 100, done: false }],
      },
    ];

    expect(getPlanExercises(workout)[0].name).toBe("Squat");
  });
});

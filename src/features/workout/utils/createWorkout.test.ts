import { describe, expect, test } from "vitest";
import { createWorkout } from "./createWorkout";
import type { DayExercise } from "@/features/days/schemas/daysSchemas";

const plan: DayExercise[] = [
  {
    name: "Bench press",
    sets: [
      { reps: 10, weight: 60 },
      { reps: 8, weight: 65 },
    ],
  },
];

describe("createWorkout", () => {
  test("marks every set as not done and keeps the plan values", () => {
    expect(createWorkout(plan)).toEqual([
      {
        id: "plan-0",
        name: "Bench press",
        sets: [
          { reps: 10, weight: 60, done: false },
          { reps: 8, weight: 65, done: false },
        ],
      },
    ]);
  });

  test("gives every exercise its own id", () => {
    const [first, second] = createWorkout([plan[0], plan[0]]);
    expect(first.id).not.toBe(second.id);
  });

  test("gives the same ids for the same plan", () => {
    expect(createWorkout(plan)).toEqual(createWorkout(plan));
  });

  test("starts an empty plan with one empty exercise", () => {
    const workout = createWorkout([]);
    expect(workout).toHaveLength(1);
    expect(workout[0].name).toBe("");
  });

  test("gives the same id for an empty plan", () => {
    expect(createWorkout([])).toEqual(createWorkout([]));
  });

  test("does not change the plan", () => {
    createWorkout(plan);
    expect(plan[0].sets[0]).toEqual({ reps: 10, weight: 60 });
  });
});

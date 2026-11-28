import { describe, expect, test } from "vitest";
import { logSchema, workoutDraftSchema } from "./workoutSchemas";

const validLog = {
  date: "2026-11-18",
  dayName: "Chest and biceps",
  exercises: [{ name: "Bench press", sets: [{ reps: 10, weight: 60 }] }],
};

describe("logSchema", () => {
  test("accepts a date, a day name and exercises", () => {
    expect(logSchema.parse(validLog)).toEqual(validLog);
  });

  test("rejects a date without leading zeros", () => {
    expect(
      logSchema.safeParse({ ...validLog, date: "2026-11-5" }).success,
    ).toBe(false);
  });

  test("rejects a date with a time", () => {
    expect(
      logSchema.safeParse({ ...validLog, date: "2026-11-18T23:30:00Z" })
        .success,
    ).toBe(false);
  });
});

const validDraft = {
  date: "2026-11-28",
  exercises: [
    {
      id: "a1",
      name: "Bench press",
      sets: [{ reps: 10, weight: 60, done: true }],
    },
  ],
};

describe("workoutDraftSchema", () => {
  test("accepts a date and workout exercises", () => {
    expect(workoutDraftSchema.parse(validDraft)).toEqual(validDraft);
  });

  test("keeps unfinished values as they are", () => {
    const draft = {
      ...validDraft,
      exercises: [
        {
          id: "a2",
          name: "Bench ",
          sets: [{ reps: 0, weight: 0, done: false }],
        },
        { id: "a3", name: "", sets: [{ reps: 10, weight: 0, done: false }] },
      ],
    };
    expect(workoutDraftSchema.parse(draft)).toEqual(draft);
  });

  test("rejects a set without done", () => {
    const draft = {
      ...validDraft,
      exercises: [
        { id: "a1", name: "Bench press", sets: [{ reps: 10, weight: 60 }] },
      ],
    };
    expect(workoutDraftSchema.safeParse(draft).success).toBe(false);
  });
});

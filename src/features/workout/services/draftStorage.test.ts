import { beforeEach, describe, expect, test } from "vitest";
import { clearDraft, loadDraft, saveDraft } from "./draftStorage";

const exercises = [
  {
    id: "a1",
    name: "Bench press",
    sets: [{ reps: 10, weight: 60, done: true }],
  },
];

describe("draftStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("returns null when there is no draft", () => {
    expect(loadDraft("u1", "d1", "2026-11-28")).toBeNull();
  });

  test("loads a draft saved today", () => {
    saveDraft("u1", "d1", "2026-11-28", exercises);
    expect(loadDraft("u1", "d1", "2026-11-28")).toEqual(exercises);
  });

  test("removes a draft from another day", () => {
    saveDraft("u1", "d1", "2026-11-27", exercises);
    expect(loadDraft("u1", "d1", "2026-11-28")).toBeNull();
    expect(localStorage.length).toBe(0);
  });

  test("removes a draft with an invalid shape", () => {
    localStorage.setItem(
      "lift-log:draft:u1:d1",
      JSON.stringify({ date: "2026-11-28", exercises: [{ name: "x" }] }),
    );
    expect(loadDraft("u1", "d1", "2026-11-28")).toBeNull();
    expect(localStorage.length).toBe(0);
  });

  test("clears a saved draft", () => {
    saveDraft("u1", "d1", "2026-11-28", exercises);
    clearDraft("u1", "d1");
    expect(loadDraft("u1", "d1", "2026-11-28")).toBeNull();
  });
});

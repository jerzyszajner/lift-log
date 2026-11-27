import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, test } from "vitest";
import { LogList } from "./LogList";
import type { Log } from "../../../workout/schemas/workoutSchemas";

const logs: Log[] = [
  {
    id: "abc",
    date: "2026-11-17",
    dayName: "Chest and biceps",
    exercises: [
      { name: "Bench press", sets: [{ reps: 10, weight: 60 }] },
      {
        name: "Biceps curl",
        sets: [
          { reps: 12, weight: 12.5 },
          { reps: 10, weight: 12.5 },
        ],
      },
    ],
  },
];

describe("LogList", () => {
  test("links each workout to its details with name, date and set count", () => {
    render(
      <MemoryRouter>
        <LogList logs={logs} />
      </MemoryRouter>,
    );

    const link = screen.getByRole("link", {
      name: "Chest and biceps, 17 Nov, 3 sets",
    });

    expect(link.getAttribute("href")).toBe("/history/abc");
  });

  test("shows a message when there are no workouts", () => {
    render(
      <MemoryRouter>
        <LogList logs={[]} />
      </MemoryRouter>,
    );

    expect(screen.getByText("No workouts yet.")).toBeTruthy();
  });
});
